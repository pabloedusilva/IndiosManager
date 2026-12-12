// =============================================================
//  utils/expiracaoSessao.js — Prazo da sessão (JWT + cookie)
//
//  JWT_EXPIRES_IN aceita segundos ou sufixo s/m/h/d
//  (ex.: '12h', '7d'). Valor inválido ou acima do teto de
//  7 dias cai para 7 dias, então a sessão padrão não muda.
// =============================================================

const MAX_SESSAO_SEGUNDOS = 7 * 24 * 60 * 60

function parseExpiracaoSegundos(valor) {
  if (typeof valor !== 'string' && typeof valor !== 'number') return MAX_SESSAO_SEGUNDOS
  const match = String(valor).trim().match(/^(\d+)([smhd])?$/)
  if (!match) return MAX_SESSAO_SEGUNDOS
  const multiplicador = { s: 1, m: 60, h: 3600, d: 86400 }[match[2] || 's']
  const segundos = Number(match[1]) * multiplicador
  if (!Number.isFinite(segundos) || segundos < 60) return MAX_SESSAO_SEGUNDOS
  return Math.min(segundos, MAX_SESSAO_SEGUNDOS)
}

module.exports = { parseExpiracaoSegundos, MAX_SESSAO_SEGUNDOS }
