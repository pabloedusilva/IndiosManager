// =============================================================
//  test/security.test.js — Middlewares de segurança HTTP
//  Roda com node:test, sem banco de dados.
// =============================================================

const { test } = require('node:test')
const assert = require('node:assert/strict')
const express = require('express')

const {
  montarOrigensPermitidas,
  opcoesCors,
  verificarOrigem,
  cabecalhosSeguranca,
  permissionsPolicy,
  enviarErro,
} = require('../middlewares/security')
const { parseExpiracaoSegundos, MAX_SESSAO_SEGUNDOS } = require('../utils/expiracaoSessao')

test('produção: origens só https e sem localhost', () => {
  const origens = montarOrigensPermitidas({
    NODE_ENV: 'production',
    CLIENT_URL: 'http://localhost:5173',
  })
  assert.deepEqual(origens, ['https://indios.onrender.com'])
})

test('produção: CLIENT_URL https entra na lista sem caminho', () => {
  const origens = montarOrigensPermitidas({
    NODE_ENV: 'production',
    CLIENT_URL: 'https://loja.exemplo.com.br/app',
  })
  assert.ok(origens.includes('https://loja.exemplo.com.br'))
  assert.ok(origens.includes('https://indios.onrender.com'))
})

test('desenvolvimento: portas locais do Vite liberadas', () => {
  const origens = montarOrigensPermitidas({ NODE_ENV: 'development' })
  assert.ok(origens.includes('http://localhost:5173'))
  assert.ok(origens.includes('http://localhost:5174'))
})

test('CORS: origem negada não gera erro (sem 500)', () => {
  const opcoes = opcoesCors(['https://indios.onrender.com'])
  opcoes.origin('https://site-malicioso.example', (erro, permitido) => {
    assert.equal(erro, null)
    assert.equal(permitido, false)
  })
  opcoes.origin('https://indios.onrender.com', (erro, permitido) => {
    assert.equal(erro, null)
    assert.equal(permitido, true)
  })
  opcoes.origin(undefined, (erro, permitido) => {
    assert.equal(erro, null)
    assert.equal(permitido, true)
  })
  assert.equal(opcoes.credentials, true)
  assert.deepEqual(opcoes.allowedHeaders, ['Content-Type'])
})

// Executa verificarOrigem com req/res falsos
function rodarVerificarOrigem({ method, path, origin }) {
  const middleware = verificarOrigem(['https://indios.onrender.com'])
  let status = null
  let corpo = null
  let avancou = false
  const req = { method, path, headers: origin ? { origin } : {} }
  const res = {
    status(codigo) { status = codigo; return this },
    json(dados) { corpo = dados; return this },
  }
  middleware(req, res, () => { avancou = true })
  return { status, corpo, avancou }
}

test('Origin/CSRF: POST de origem desconhecida é bloqueado', () => {
  const r = rodarVerificarOrigem({
    method: 'POST', path: '/api/pedidos', origin: 'https://site-malicioso.example',
  })
  assert.equal(r.avancou, false)
  assert.equal(r.status, 403)
  assert.equal(r.corpo.code, 'ORIGIN_NOT_ALLOWED')
})

test('Origin/CSRF: POST do frontend e sem Origin passam', () => {
  assert.equal(rodarVerificarOrigem({
    method: 'POST', path: '/api/pedidos', origin: 'https://indios.onrender.com',
  }).avancou, true)
  assert.equal(rodarVerificarOrigem({
    method: 'DELETE', path: '/api/produtos/1', origin: undefined,
  }).avancou, true)
})

test('Origin/CSRF: GET nunca é bloqueado', () => {
  assert.equal(rodarVerificarOrigem({
    method: 'GET', path: '/api/pedidos', origin: 'https://site-malicioso.example',
  }).avancou, true)
})

test('cabeçalhos de segurança presentes e sem x-powered-by', async () => {
  const app = express()
  app.disable('x-powered-by')
  app.use(cabecalhosSeguranca)
  app.use(permissionsPolicy)
  app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

  const servidor = app.listen(0)
  try {
    const { port } = servidor.address()
    const resposta = await fetch(`http://127.0.0.1:${port}/api/health`)
    assert.equal(resposta.status, 200)
    assert.equal(resposta.headers.get('x-powered-by'), null)
    assert.match(resposta.headers.get('content-security-policy'), /frame-ancestors 'none'/)
    assert.match(resposta.headers.get('content-security-policy'), /default-src 'none'/)
    assert.equal(resposta.headers.get('cross-origin-resource-policy'), 'cross-origin')
    assert.match(resposta.headers.get('strict-transport-security'), /max-age=31536000/)
    assert.equal(resposta.headers.get('x-content-type-options'), 'nosniff')
    assert.equal(resposta.headers.get('referrer-policy'), 'no-referrer')
    assert.match(resposta.headers.get('permissions-policy'), /camera=\(\)/)
    assert.equal(resposta.headers.get('x-frame-options'), 'DENY')
  } finally {
    servidor.close()
  }
})

test('enviarErro: produção não vaza detalhe interno', () => {
  const anterior = process.env.NODE_ENV
  process.env.NODE_ENV = 'production'
  try {
    let corpo
    const res = {
      status() { return this },
      json(dados) { corpo = dados; return this },
    }
    enviarErro(res, 500, 'Erro ao listar notas fiscais', new Error('senha do banco xyz'))
    assert.deepEqual(corpo, { success: false, message: 'Erro ao listar notas fiscais' })
  } finally {
    process.env.NODE_ENV = anterior
  }
})

test('expiração da sessão tem teto de 7 dias', () => {
  assert.equal(parseExpiracaoSegundos('7d'), MAX_SESSAO_SEGUNDOS)
  assert.equal(parseExpiracaoSegundos('30d'), MAX_SESSAO_SEGUNDOS)
  assert.equal(parseExpiracaoSegundos('12h'), 12 * 3600)
  assert.equal(parseExpiracaoSegundos('invalido'), MAX_SESSAO_SEGUNDOS)
  assert.equal(parseExpiracaoSegundos(undefined), MAX_SESSAO_SEGUNDOS)
})
