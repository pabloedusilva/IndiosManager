// Testes da allowlist de URLs de imagem (nota.imagem)
import { describe, expect, it } from 'vitest'
import { resolverImagemSegura } from '../imageUrl'

const FALLBACK = '/update/new-update.png'

describe('resolverImagemSegura', () => {
  it('aceita caminho relativo da própria origem', () => {
    expect(resolverImagemSegura('/update/nova.png', FALLBACK)).toBe('/update/nova.png')
  })

  it('aceita data:image em base64', () => {
    const dataUrl = 'data:image/png;base64,iVBORw0KGgo='
    expect(resolverImagemSegura(dataUrl, FALLBACK)).toBe(dataUrl)
  })

  it('recusa URL externa e usa o fallback', () => {
    expect(resolverImagemSegura('https://exemplo.com/img.png', FALLBACK)).toBe(FALLBACK)
    expect(resolverImagemSegura('http://exemplo.com/img.png', FALLBACK)).toBe(FALLBACK)
  })

  it('recusa URL protocol-relative e com barra invertida', () => {
    expect(resolverImagemSegura('//exemplo.com/img.png', FALLBACK)).toBe(FALLBACK)
    expect(resolverImagemSegura('/\\exemplo.com/img.png', FALLBACK)).toBe(FALLBACK)
  })

  it('recusa esquemas perigosos e valores inválidos', () => {
    expect(resolverImagemSegura('javascript:alert(1)', FALLBACK)).toBe(FALLBACK)
    expect(resolverImagemSegura('data:text/html;base64,PHNjcmlwdD4=', FALLBACK)).toBe(FALLBACK)
    expect(resolverImagemSegura('', FALLBACK)).toBe(FALLBACK)
    expect(resolverImagemSegura(null, FALLBACK)).toBe(FALLBACK)
    expect(resolverImagemSegura(undefined, FALLBACK)).toBe(FALLBACK)
    expect(resolverImagemSegura(42, FALLBACK)).toBe(FALLBACK)
  })
})
