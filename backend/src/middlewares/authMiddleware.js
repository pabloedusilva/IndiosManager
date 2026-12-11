// =============================================================
//  middlewares/authMiddleware.js — Verificação de JWT via cookie
//  Com suporte melhorado para dispositivos móveis
//
//  Lê o token do cookie httpOnly "auth_token", valida a assinatura
//  e anexa o usuário ao req. Retorna 401 se inválido ou ausente.
// =============================================================

const jwt = require('jsonwebtoken')
const rateLimit = require('express-rate-limit')

const JWT_SECRET = process.env.JWT_SECRET

// Garante que o segredo está configurado antes de iniciar
if (!JWT_SECRET) {
  console.error('[Auth] FATAL: JWT_SECRET não definido nas variáveis de ambiente.')
  process.exit(1)
}

// ── Rate limiter para rotas de autenticação ───────────────────
//  Máximo de 10 tentativas por IP em uma janela de 15 minutos
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Muitas tentativas de login. Tente novamente em 15 minutos.',
  },
  // Não revelar informações sobre o limite no header
  skipSuccessfulRequests: true,
})

// ── Middleware de autenticação obrigatória ────────────────────
function requireAuth(req, res, next) {
  const token = req.cookies?.auth_token

  // Log para debug em mobile
  if (process.env.DEBUG_AUTH === 'true') {
    console.log('[Auth] requireAuth chamado')
    console.log('[Auth] Path:', req.path)
    console.log('[Auth] Cookies recebidos:', Object.keys(req.cookies || {}))
    console.log('[Auth] Token presente:', !!token)
    if (token) {
      console.log('[Auth] Token (primeiros 20 chars):', token.substring(0, 20) + '...')
    }
  }

  if (!token) {
    if (process.env.DEBUG_AUTH === 'true') {
      console.log('[Auth] Token ausente - retornando 401')
    }
    return res.status(401).json({
      success: false,
      message: 'Não autenticado. Faça login para continuar.',
      code: 'NO_TOKEN',
    })
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET, {
      algorithms: ['HS256'],
    })
    
    if (process.env.DEBUG_AUTH === 'true') {
      console.log('[Auth] Token válido - usuário:', payload.usuario)
    }
    
    req.usuario = { id: payload.sub, usuario: payload.usuario, role: payload.role || 'user' }
    next()
  } catch (err) {
    if (process.env.DEBUG_AUTH === 'true') {
      console.log('[Auth] Token inválido:', err.message)
    }
    
    // Token expirado ou inválido — limpa o cookie corrompido
    const IS_PROD = process.env.NODE_ENV === 'production'
    res.clearCookie('auth_token', {
      httpOnly: true,
      secure: IS_PROD,
      sameSite: IS_PROD ? 'none' : 'lax',
      path: '/',
    })
    return res.status(401).json({
      success: false,
      message: 'Sessão expirada ou inválida. Faça login novamente.',
      code: 'INVALID_TOKEN',
      error: process.env.DEBUG_AUTH === 'true' ? err.message : undefined,
    })
  }
}

module.exports = { requireAuth, authRateLimiter }
