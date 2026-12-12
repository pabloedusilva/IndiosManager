// =============================================================
//  utils/urlSegura.js — Validação de URLs externas (anti-SSRF)
//
//  Usado antes de buscar/redirecionar para URLs vindas de
//  respostas de terceiros (Focus NFe: backup, DANFE, XML).
//  Regras:
//    · Apenas https (sem downgrade para http)
//    · Sem credenciais embutidas (user:pass@host)
//    · Host público: bloqueia loopback, redes privadas,
//      link-local, CGNAT e multicast
//    · Porta padrão (443) apenas
// =============================================================

// Verifica se um IPv4 (array de 4 octetos) é privado/reservado
function ipv4Privado([a, b]) {
  if (a === 0 || a === 10 || a === 127) return true // "esta rede", privada, loopback
  if (a === 169 && b === 254) return true // link-local (metadados de nuvem)
  if (a === 172 && b >= 16 && b <= 31) return true // privada
  if (a === 192 && b === 168) return true // privada
  if (a === 192 && b === 0) return true // reservado (192.0.0.0/24 e 192.0.2.0/24)
  if (a === 198 && (b === 18 || b === 19)) return true // benchmarking
  if (a === 198 && b === 51) return true // TEST-NET-2
  if (a === 203 && b === 0) return true // TEST-NET-3
  if (a === 100 && b >= 64 && b <= 127) return true // CGNAT
  if (a >= 224) return true // multicast / reservado / broadcast
  return false
}

// Verifica se o hostname aponta para destino interno/privado
function hostPrivado(hostname) {
  if (!hostname) return true
  const host = String(hostname).toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '')

  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) return true
  if (host === '::' || host === '::1') return true

  // IPv6: link-local (fe80::/10), unique local (fc00::/7) e mapeado (::ffff:a.b.c.d)
  if (host.includes(':')) {
    if (/^fe[89ab]/.test(host)) return true
    if (/^f[cd]/.test(host)) return true
    const mapeado = host.match(/^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/)
    if (mapeado) return hostPrivado(mapeado[1])
    return false
  }

  // IPv4 literal
  const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (ipv4) {
    const octetos = ipv4.slice(1).map(Number)
    if (octetos.some((o) => o > 255)) return true
    return ipv4Privado(octetos)
  }

  // Host sem ponto (nome interno de rede, ex.: "metadata", "db-interno")
  if (!host.includes('.')) return true

  return false
}

// Valida uma URL absoluta https pública. Retorna a URL ou null.
function validarUrlHttpsSegura(valor) {
  if (typeof valor !== 'string' || valor.length === 0 || valor.length > 4096) return null
  let url
  try {
    url = new URL(valor)
  } catch {
    return null
  }
  if (url.protocol !== 'https:') return null
  if (url.username || url.password) return null
  if (url.port && url.port !== '443') return null
  if (hostPrivado(url.hostname)) return null
  return url
}

// Resolve um caminho/URL vindo do Focus NFe para uma URL https segura.
// Aceita caminho relativo ("/arquivos/...") resolvido contra a base
// oficial e URL absoluta https pública (storage do Focus).
// Retorna a URL final (string) ou null se insegura/inválida.
function resolverUrlFiscal(valor, baseUrl) {
  if (typeof valor !== 'string' || valor.length === 0 || valor.length > 4096) return null
  // Sem caracteres de controle nem barra invertida (evita truques de parsing)
  if (/[\u0000-\u001f\u007f\\]/.test(valor)) return null

  if (valor.startsWith('/')) {
    // "//host/..." é URL protocol-relative: trata como absoluta (https)
    if (valor.startsWith('//')) {
      const url = validarUrlHttpsSegura(`https:${valor}`)
      return url ? url.href : null
    }
    const base = validarUrlHttpsSegura(baseUrl)
    if (!base) return null
    const url = new URL(valor, base)
    return validarUrlHttpsSegura(url.href) ? url.href : null
  }

  const url = validarUrlHttpsSegura(valor)
  return url ? url.href : null
}

module.exports = { hostPrivado, validarUrlHttpsSegura, resolverUrlFiscal }
