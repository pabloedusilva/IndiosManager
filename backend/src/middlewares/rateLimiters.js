// ════════════════════════════════════════════════════════════════════════════
// MIDDLEWARE: Rate Limiters
// ════════════════════════════════════════════════════════════════════════════
// Limitadores de taxa específicos para operações fiscais.
//
// LIMITADORES:
// - rateLimitGlobal          → Max 300 requisições por minuto por IP
// - rateLimitEmissao         → Max 5 emissões por minuto por usuário
// - rateLimitCancelamento    → Max 5 cancelamentos por minuto
// - rateLimitConsulta        → Max 20 consultas por minuto
// - rateLimitConsultaStatus  → Max 60 consultas de status por minuto
// - rateLimitPesado          → Max 30 operações pesadas por minuto
// - rateLimitConfig          → Max 10 alterações de config por minuto
//
// JUSTIFICATIVA:
// Protege contra:
// - Emissões acidentais em massa
// - Ataques de força bruta em endpoints sensíveis
// - Sobrecarga na API do provider externo
// - Custos excessivos por excesso de requisições
//
// IMPLEMENTAÇÃO:
// - Usa express-rate-limit
// - Baseado em IP + userId
// - Headers de resposta incluem: X-RateLimit-*
// ════════════════════════════════════════════════════════════════════════════

const rateLimit = require('express-rate-limit')

/**
 * Rate limiter para emissão de notas fiscais
 * Max: 5 requisições por minuto
 */
const rateLimitEmissao = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 5,
  message: {
    success: false,
    message: 'Muitas tentativas de emissão. Aguarde 1 minuto e tente novamente.'
  },
  standardHeaders: true,
  legacyHeaders: false
})

/**
 * Rate limiter para cancelamento de notas
 * Max: 5 requisições por minuto
 * Identificador: IP padrão (com tratamento automático de IPv6)
 */
const rateLimitCancelamento = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 5, // máximo 5 cancelamentos por minuto
  message: {
    success: false,
    message: 'Muitas tentativas de cancelamento. Aguarde um momento e tente novamente.',
    codigo: 'RATE_LIMIT_EXCEEDED',
    retry_after: 60 // segundos
  },
  standardHeaders: true,
  legacyHeaders: false,
  // Usa o keyGenerator padrão (IP com tratamento automático de IPv6)
  // Handler customizado com log de violações
  handler: (req, res) => {
    console.warn(`[RATE_LIMIT] Cancelamento bloqueado:`, {
      ip: req.ip,
      usuario_id: req.usuario?.id || 'anonymous',
      rota: req.path,
      timestamp: new Date().toISOString()
    })
    res.status(429).json({
      success: false,
      message: 'Muitas tentativas de cancelamento. Aguarde um momento e tente novamente.',
      codigo: 'RATE_LIMIT_EXCEEDED',
      retry_after: 60 // segundos
    })
  }
})

/**
 * Rate limiter para consultas de status
 * Max: 20 requisições por minuto
 */
const rateLimitConsulta = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 20,
  message: {
    success: false,
    message: 'Muitas consultas. Aguarde 1 minuto e tente novamente.'
  },
  standardHeaders: true,
  legacyHeaders: false
})

/**
 * Rate limiter para alterações de configuração
 * Max: 10 requisições por minuto (apenas admin)
 */
const rateLimitConfig = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 10,
  message: {
    success: false,
    message: 'Muitas alterações de configuração. Aguarde 1 minuto e tente novamente.'
  },
  standardHeaders: true,
  legacyHeaders: false
})

/**
 * Rate limiter estrito genérico
 * Max: 5 requisições por minuto
 */
const rateLimitStrict = (name = 'strict') => rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 5,
  message: {
    success: false,
    message: `Muitas requisições para ${name}. Aguarde 1 minuto e tente novamente.`
  },
  standardHeaders: true,
  legacyHeaders: false
})

/**
 * Rate limiter global da API
 * Max: 300 requisições por minuto por IP
 * Generoso de propósito: dashboard faz polling a cada 10s e
 * pedidos a cada 30s, com vários dispositivos no mesmo IP
 * (NAT da loja). Health checks ficam isentos.
 */
const rateLimitGlobal = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 300,
  message: {
    success: false,
    message: 'Muitas requisições. Aguarde um momento e tente novamente.'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.path === '/health' || req.path === '/api/health'
})

/**
 * Rate limiter para consulta de status na SEFAZ (individual e batch)
 * Max: 60 requisições por minuto
 * O frontend faz polling do batch a cada 3s enquanto há nota
 * "emitindo" (20/min por dispositivo); 60/min comporta alguns
 * dispositivos sem travar o fluxo.
 */
const rateLimitConsultaStatus = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 60,
  message: {
    success: false,
    message: 'Muitas consultas de status. Aguarde um momento e tente novamente.'
  },
  standardHeaders: true,
  legacyHeaders: false
})

/**
 * Rate limiter para operações pesadas
 * Max: 30 requisições por minuto
 * Downloads (ZIP/PDF/XML/DANFE), cálculo de impostos,
 * sincronização de estatísticas e geração de relatórios.
 */
const rateLimitPesado = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 30,
  message: {
    success: false,
    message: 'Muitas operações pesadas em sequência. Aguarde um momento e tente novamente.'
  },
  standardHeaders: true,
  legacyHeaders: false
})

module.exports = {
  rateLimitGlobal,
  rateLimitConsultaStatus,
  rateLimitPesado,
  rateLimitEmissao,
  rateLimitCancelamento,
  rateLimitConsulta,
  rateLimitConfig,
  rateLimitStrict
}
