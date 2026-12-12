// =============================================================
//  test/validators.test.js — Helpers e cadeias de validação
//  Roda com node:test, sem banco de dados.
// =============================================================

const { test } = require('node:test')
const assert = require('node:assert/strict')
const express = require('express')

const {
  parseIdPositivo,
  validarIdParam,
  mesValido,
  clampInteiro,
  escaparLike,
  textoBusca,
  validarPedido,
  validarProduto,
} = require('../middlewares/validators')
const { validarCPF, validarEmissaoNFe } = require('../middlewares/fiscalValidators')

test('parseIdPositivo aceita inteiro positivo e rejeita o resto', () => {
  assert.equal(parseIdPositivo('12'), 12)
  assert.equal(parseIdPositivo(3), 3)
  assert.equal(parseIdPositivo('0'), null)
  assert.equal(parseIdPositivo('-1'), null)
  assert.equal(parseIdPositivo('1.5'), null)
  assert.equal(parseIdPositivo('abc'), null)
  assert.equal(parseIdPositivo('1 OR 1=1'), null)
  assert.equal(parseIdPositivo(null), null)
  assert.equal(parseIdPositivo({}), null)
})

test('validarIdParam bloqueia id inválido e normaliza válido', () => {
  const middleware = validarIdParam()
  let status = null
  const res = {
    status(codigo) { status = codigo; return this },
    json() { return this },
  }
  middleware({ params: { id: 'abc' } }, res, () => assert.fail('não deveria avançar'))
  assert.equal(status, 400)

  const req = { params: { id: '42' } }
  let avancou = false
  middleware(req, res, () => { avancou = true })
  assert.equal(avancou, true)
  assert.equal(req.params.id, 42)
})

test('mesValido exige YYYY-MM com mês real', () => {
  assert.equal(mesValido('2026-12'), true)
  assert.equal(mesValido('2026-01'), true)
  assert.equal(mesValido('2026-13'), false)
  assert.equal(mesValido('2026-00'), false)
  assert.equal(mesValido('2026-1'), false)
  assert.equal(mesValido('12-2026'), false)
  assert.equal(mesValido(202612), false)
})

test('clampInteiro aplica padrão e tetos sem rejeitar', () => {
  assert.equal(clampInteiro('50', 1000, 1, 1000), 50)
  assert.equal(clampInteiro('99999', 1000, 1, 1000), 1000)
  assert.equal(clampInteiro('-5', 1000, 1, 1000), 1)
  assert.equal(clampInteiro('abc', 1000, 1, 1000), 1000)
  assert.equal(clampInteiro(undefined, 1, 1, 100), 1)
})

test('escaparLike neutraliza curingas da busca', () => {
  assert.equal(escaparLike('50%_off\\'), '50\\%\\_off\\\\')
  assert.equal(escaparLike('maria'), 'maria')
})

test('textoBusca normaliza tipo, espaços e tamanho', () => {
  assert.equal(textoBusca('  maria  '), 'maria')
  assert.equal(textoBusca(''), undefined)
  assert.equal(textoBusca(123), undefined)
  assert.equal(textoBusca('a'.repeat(200)).length, 100)
})

test('validarCPF exige string', () => {
  assert.equal(validarCPF(12345678909), false)
  assert.equal(validarCPF(null), false)
  assert.equal(validarCPF('111.111.111-11'), false)
})

test('validarEmissaoNFe exige pedidoId inteiro positivo', () => {
  let status = null
  const res = {
    status(codigo) { status = codigo; return this },
    json() { return this },
  }
  validarEmissaoNFe({ body: { pedidoId: '1; DROP TABLE pedidos' } }, res,
    () => assert.fail('não deveria avançar'))
  assert.equal(status, 400)

  let avancou = false
  validarEmissaoNFe({ body: { pedidoId: 10 } }, res, () => { avancou = true })
  assert.equal(avancou, true)
})

// Sobe um app mínimo com as cadeias de validação
async function comAppDeValidacao(fn) {
  const app = express()
  app.use(express.json())
  app.post('/pedidos', validarPedido, (req, res) => res.status(201).json({ ok: true }))
  app.post('/produtos', validarProduto, (req, res) => res.status(201).json({ ok: true }))
  const servidor = app.listen(0)
  try {
    await fn(`http://127.0.0.1:${servidor.address().port}`)
  } finally {
    servidor.close()
  }
}

async function postJson(url, corpo) {
  const resposta = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corpo),
  })
  return resposta.status
}

test('pedido válido sem nome/preço do item passa (servidor resolve)', async () => {
  await comAppDeValidacao(async (base) => {
    const status = await postJson(`${base}/pedidos`, {
      nomeCliente: 'Maria',
      itens: [{ produtoId: 1, quantidade: 2 }],
    })
    assert.equal(status, 201)
  })
})

test('pedido com quantidade absurda ou itens demais é rejeitado', async () => {
  await comAppDeValidacao(async (base) => {
    assert.equal(await postJson(`${base}/pedidos`, {
      nomeCliente: 'Maria',
      itens: [{ produtoId: 1, quantidade: 100000 }],
    }), 422)
    assert.equal(await postJson(`${base}/pedidos`, {
      nomeCliente: 'Maria',
      itens: Array.from({ length: 101 }, () => ({ produtoId: 1, quantidade: 1 })),
    }), 422)
    assert.equal(await postJson(`${base}/pedidos`, {
      nomeCliente: { $ne: null },
      itens: [{ produtoId: 1, quantidade: 1 }],
    }), 422)
  })
})

test('produto com preço acima do teto é rejeitado', async () => {
  await comAppDeValidacao(async (base) => {
    assert.equal(await postJson(`${base}/produtos`, {
      nome: 'Espetinho', preco: 999999999, ncm: '21069090',
    }), 422)
    assert.equal(await postJson(`${base}/produtos`, {
      nome: 'Espetinho', preco: 15.5, ncm: '21069090', categoriaId: 1,
    }), 201)
  })
})
