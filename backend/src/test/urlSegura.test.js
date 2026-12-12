// =============================================================
//  test/urlSegura.test.js — Validação anti-SSRF de URLs fiscais
//  Roda com node:test, sem banco de dados.
// =============================================================

const { test } = require('node:test')
const assert = require('node:assert/strict')

const {
  hostPrivado,
  validarUrlHttpsSegura,
  resolverUrlFiscal,
} = require('../utils/urlSegura')

test('hostPrivado bloqueia loopback, privadas e metadados', () => {
  for (const host of [
    'localhost', 'api.localhost', '127.0.0.1', '10.0.0.5',
    '172.16.0.1', '172.31.255.255', '192.168.1.1',
    '169.254.169.254', '100.64.0.1', '0.0.0.0', '::1',
    'fe80::1', 'fd00::1', 'metadata', 'servidor.interno.local',
  ]) {
    assert.equal(hostPrivado(host), true, host)
  }
})

test('hostPrivado libera hosts públicos', () => {
  for (const host of [
    'api.focusnfe.com.br', 'homologacao.focusnfe.com.br',
    'storage.googleapis.com', '8.8.8.8', '172.32.0.1',
  ]) {
    assert.equal(hostPrivado(host), false, host)
  }
})

test('validarUrlHttpsSegura exige https público sem credenciais', () => {
  assert.ok(validarUrlHttpsSegura('https://api.focusnfe.com.br/v2/nfce/1'))
  assert.equal(validarUrlHttpsSegura('http://api.focusnfe.com.br/v2/nfce/1'), null)
  assert.equal(validarUrlHttpsSegura('https://127.0.0.1/admin'), null)
  assert.equal(validarUrlHttpsSegura('https://169.254.169.254/latest/meta-data'), null)
  assert.equal(validarUrlHttpsSegura('https://user:pass@api.focusnfe.com.br/'), null)
  assert.equal(validarUrlHttpsSegura('https://api.focusnfe.com.br:8443/'), null)
  assert.equal(validarUrlHttpsSegura('javascript:alert(1)'), null)
  assert.equal(validarUrlHttpsSegura('não é url'), null)
  assert.equal(validarUrlHttpsSegura(null), null)
})

test('resolverUrlFiscal resolve caminho relativo na base oficial', () => {
  assert.equal(
    resolverUrlFiscal('/arquivos/nota.xml', 'https://api.focusnfe.com.br'),
    'https://api.focusnfe.com.br/arquivos/nota.xml',
  )
  assert.equal(
    resolverUrlFiscal('/danfe/abc?x=1', 'https://homologacao.focusnfe.com.br'),
    'https://homologacao.focusnfe.com.br/danfe/abc?x=1',
  )
})

test('resolverUrlFiscal aceita storage https e bloqueia o resto', () => {
  assert.equal(
    resolverUrlFiscal('https://storage.exemplo.com/nota.xml', 'https://api.focusnfe.com.br'),
    'https://storage.exemplo.com/nota.xml',
  )
  assert.equal(resolverUrlFiscal('http://storage.exemplo.com/nota.xml', 'https://api.focusnfe.com.br'), null)
  assert.equal(resolverUrlFiscal('//127.0.0.1/admin', 'https://api.focusnfe.com.br'), null)
  assert.equal(resolverUrlFiscal('/\\evil.example/x', 'https://api.focusnfe.com.br'), null)
  assert.equal(resolverUrlFiscal('nota.xml', 'https://api.focusnfe.com.br'), null)
  assert.equal(resolverUrlFiscal('', 'https://api.focusnfe.com.br'), null)
})
