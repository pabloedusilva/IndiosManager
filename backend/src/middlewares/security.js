// =============================================================
//  middlewares/security.js — Segurança HTTP da API
//
//  Concentra:
//    · Origens permitidas (CORS + verificação de Origin/CSRF)
//    · Cabeçalhos de segurança (helmet + Permissions-Policy)
//    · Logger de requisições sem dados sensíveis
//    · Respostas de erro sem vazar detalhes internos
//
//  Em produção, localhost nunca é origem permitida e apenas
//  origens https entram na lista. Em desenvolvimento, as
//  portas locais do Vite continuam liberadas.
// =============================================================

const helmet = require('helmet')

// ── Origens permitidas ────────────────────────────────────────

// Normaliza uma origem configurada (remove caminho/barra final).
// Retorna null se não for uma origem http(s) válida.
function normalizarOrigem(valor) {
  if (typeof valor !== 'string' || !valor.trim()) return null
  try {
    const url = new URL(valor.trim())
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    return url.origin
  } catch {
    return null
  }
}

function ehLocalhost(origem) {
  try {
    const { hostname } = new URL(origem)
    return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1'
  } catch {
    return false
  }
}

// Monta a lista de origens permitidas a partir do ambiente.
function montarOrigensPermitidas(env = process.env) {
  const origens = new Set()
  const producao = env.NODE_ENV === 'production'
  const cliente = normalizarOrigem(env.CLIENT_URL)

  if (producao) {
    // Produção: somente https e nunca localhost
    if (cliente && cliente.startsWith('https://') && !ehLocalhost(cliente)) {
      origens.add(cliente)
    }
    origens.add('https://indios.onrender.com')
  } else {
    origens.add(cliente || 'http://localhost:5173')
    origens.add('http://localhost:5173')
    origens.add('http://localhost:5174') // Vite preview
  }

  return [...origens]
}

// ── CORS ──────────────────────────────────────────────────────
// Origem negada NÃO gera erro (antes gerava 500): apenas não
// emite os cabeçalhos CORS e o navegador bloqueia a leitura.
function opcoesCors(origensPermitidas) {
  return {
    origin(origin, callback) {
      // Requisições sem Origin (curl, apps, health check) são permitidas
      if (!origin) return callback(null, true)
      return callback(null, origensPermitidas.includes(origin))
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    exposedHeaders: [
      'Content-Disposition',
      'X-Partial-Download',
      'X-Downloaded-Count',
      'X-Total-Count',
      'X-Partial-Success',
      'X-Failed-Count',
    ],
    maxAge: 86400, // cache do preflight por 1 dia
  }
}

// ── Verificação de Origin (defesa CSRF) ───────────────────────
// O cookie de sessão usa SameSite=None em produção (frontend e
// API em domínios diferentes), então métodos que alteram dados
// exigem Origin conhecida. Sem Origin (curl/servidor) permite:
// nesses casos não há cookie de navegador para abusar.
const METODOS_MUTAVEIS = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])

function verificarOrigem(origensPermitidas) {
  return (req, res, next) => {
    if (!METODOS_MUTAVEIS.has(req.method)) return next()
    if (req.path !== '/api' && !req.path.startsWith('/api/')) return next()

    const origin = req.headers.origin
    if (!origin) return next()
    if (origensPermitidas.includes(origin)) return next()

    return res.status(403).json({
      success: false,
      message: 'Origem não permitida.',
      code: 'ORIGIN_NOT_ALLOWED',
    })
  }
}

// ── Cabeçalhos de segurança ───────────────────────────────────
// API JSON: CSP restritiva (nada é carregado), sem iframe.
// CORP cross-origin para o frontend (outro domínio) continuar
// conseguindo ler as respostas via fetch.
const cabecalhosSeguranca = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'none'"],
      frameAncestors: ["'none'"],
      baseUri: ["'none'"],
      formAction: ["'none'"],
    },
  },
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  crossOriginEmbedderPolicy: false,
  frameguard: { action: 'deny' },
  hsts: { maxAge: 31536000, includeSubDomains: true },
  referrerPolicy: { policy: 'no-referrer' },
  noSniff: true,
})

// Permissions-Policy não é coberta pelo helmet: desliga APIs
// do navegador que a API não usa.
function permissionsPolicy(req, res, next) {
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  )
  next()
}

// ── Logger de requisições ─────────────────────────────────────
// Produção: JSON estruturado só com método, caminho (sem query
// string), status e duração. Nunca registra cookies, tokens,
// cabeçalhos ou corpo. Health checks ficam fora (ruído do Render).
function loggerRequisicoes(req, res, next) {
  if (req.path === '/health' || req.path === '/api/health') return next()

  const inicio = Date.now()
  // Captura agora: dentro dos routers req.path é reescrito
  const metodo = req.method
  const caminho = req.path
  res.on('finish', () => {
    if (process.env.NODE_ENV === 'production') {
      console.log(JSON.stringify({
        nivel: 'info',
        metodo,
        caminho,
        status: res.statusCode,
        duracaoMs: Date.now() - inicio,
        timestamp: new Date().toISOString(),
      }))
    } else if (process.env.NODE_ENV === 'development') {
      console.log(`${metodo} ${caminho} ${res.statusCode} ${Date.now() - inicio}ms`)
    }
  })
  next()
}

// ── Erros sem vazamento de detalhes ───────────────────────────
// Em produção, a mensagem interna nunca vai para o cliente;
// fora de produção, o detalhe ajuda no debug local.
function detalheErro(error) {
  if (process.env.NODE_ENV === 'production') return undefined
  return error?.message
}

// Responde { success: false, message } preservando o contrato
// atual, com código útil quando o erro carrega um (ex.: Focus).
function enviarErro(res, status, message, error) {
  const corpo = { success: false, message }
  const codigo = error?.code
  if (typeof codigo === 'string' && /^[A-Za-z0-9_.-]{1,40}$/.test(codigo)) {
    corpo.codigo = codigo
  } else if (typeof codigo === 'number' && Number.isFinite(codigo)) {
    corpo.codigo = codigo
  }
  const detalhe = detalheErro(error)
  if (detalhe) corpo.error = detalhe
  return res.status(status).json(corpo)
}

module.exports = {
  montarOrigensPermitidas,
  opcoesCors,
  verificarOrigem,
  cabecalhosSeguranca,
  permissionsPolicy,
  loggerRequisicoes,
  detalheErro,
  enviarErro,
}
