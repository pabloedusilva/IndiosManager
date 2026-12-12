// =============================================================
//  utils/imageUrl.js
//
//  Valida URLs de imagem vindas do banco/API antes de
//  renderizar. Aceita apenas:
//    · caminho relativo da própria origem ("/update/..."),
//      sem "//" (que apontaria para outro domínio);
//    · data:image/... (imagem embutida já usada pelo sistema).
//
//  Qualquer outro valor (URL externa, javascript:, etc.) é
//  recusado e substituído pelo fallback, para nunca renderizar
//  imagem de origem não confiável nem imagem quebrada. Isso
//  também mantém compatibilidade com a CSP img-src 'self'
//  data: blob: definida no render.yaml.
// =============================================================

const DATA_IMAGE_REGEX = /^data:image\/(?:png|jpe?g|gif|webp|svg\+xml);base64,[a-z0-9+/=]+$/i

/**
 * Retorna a URL se ela for segura para uso em <img>, ou o
 * fallback caso contrário.
 *
 * @param {unknown} valor URL candidata (ex: nota.imagem)
 * @param {string} fallback imagem padrão da própria origem
 * @returns {string}
 */
export function resolverImagemSegura(valor, fallback) {
  if (typeof valor !== 'string') return fallback

  const url = valor.trim()
  if (!url) return fallback

  // data:image embutida (base64)
  if (DATA_IMAGE_REGEX.test(url)) return url

  // Caminho relativo da própria origem: começa com "/" mas não
  // com "//" nem "/\" (ambos podem apontar para outro domínio),
  // e sem caracteres de controle ou espaços.
  const ehCaminhoRelativo =
    url.startsWith('/') &&
    !url.startsWith('//') &&
    !url.startsWith('/\\') &&
    !url.includes('\\') &&
    // eslint-disable-next-line no-control-regex
    !/[\s\u0000-\u001f\u007f]/.test(url)

  return ehCaminhoRelativo ? url : fallback
}
