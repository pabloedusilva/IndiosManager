// =============================================================
//  server.js — Servidor Express principal
// =============================================================

require('dotenv').config()

const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const {
  montarOrigensPermitidas,
  opcoesCors,
  verificarOrigem,
  cabecalhosSeguranca,
  permissionsPolicy,
  loggerRequisicoes,
} = require('./middlewares/security')
const { rateLimitGlobal } = require('./middlewares/rateLimiters')

const app = express()
const PORT = process.env.PORT || 3333
const IS_PROD = process.env.NODE_ENV === 'production'

// Não anuncia o framework e, atrás do proxy do Render em
// produção, confia em 1 salto para o IP real (rate limit)
app.disable('x-powered-by')
if (IS_PROD) app.set('trust proxy', 1)

// =============================================================
//  MIDDLEWARES GLOBAIS
// =============================================================

// Cabeçalhos de segurança (helmet) + Permissions-Policy
app.use(cabecalhosSeguranca)
app.use(permissionsPolicy)

// CORS: origem negada apenas não recebe os cabeçalhos CORS
// (sem erro 500). Em produção, localhost não é permitido.
const origensPermitidas = montarOrigensPermitidas()
app.use(cors(opcoesCors(origensPermitidas)))

// Defesa CSRF: métodos que alteram dados exigem Origin
// conhecida quando o navegador a envia (cookie SameSite=None)
app.use(verificarOrigem(origensPermitidas))

// Rate limit global generoso (polling + vários dispositivos)
app.use(rateLimitGlobal)

// Parsers com teto de tamanho (antes eram 50mb)
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true, limit: '1mb', parameterLimit: 100 }))
app.use(cookieParser())

// Log estruturado sem query string, cookies ou tokens
app.use(loggerRequisicoes)

// =============================================================
//  ROTAS
// =============================================================

// Rota de health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Rota de health check com /api prefix (para compatibilidade)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Rotas de autenticação
app.use('/api/auth', require('./routes/auth'))

// Rotas de produtos
app.use('/api/produtos', require('./routes/produtos'))

// Rotas de categorias
app.use('/api/categorias', require('./routes/categorias'))

// Rotas de pedidos
app.use('/api/pedidos', require('./routes/pedidos'))

// Rotas de notas fiscais
app.use('/api/notas-fiscais', require('./routes/notasFiscais'))

// Rotas de dashboard
app.use('/api/dashboard', require('./routes/dashboard'))

// Rotas de estatísticas
app.use('/api/estatisticas', require('./routes/estatisticas'))

// Rotas de cardápio público
app.use('/api/cardapio', require('./routes/cardapio'))

// Rotas de update notes
app.use('/api/update-notes', require('./routes/updateNotes'))

// Rota 404
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' })
})

// =============================================================
//  TRATAMENTO DE ERROS GLOBAL
// =============================================================

app.use((err, req, res, next) => {
  // Status válido do erro ou 500; corpo grande/JSON inválido
  // dos parsers ganham mensagens próprias sem vazar detalhes
  let status = err.status || err.statusCode || 500
  if (!Number.isInteger(status) || status < 400 || status > 599) status = 500

  let mensagem = 'Erro interno do servidor'
  if (err.type === 'entity.too.large') {
    status = 413
    mensagem = 'Corpo da requisição muito grande.'
  } else if (err.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    status = 400
    mensagem = 'JSON inválido.'
  } else if (status < 500 && err.exporMensagem) {
    // Erro de negócio com mensagem segura para o cliente
    mensagem = err.message
  } else if (status < 500) {
    mensagem = 'Requisição inválida.'
  }

  // Log sem query string nem dados do cliente
  console.error(JSON.stringify({
    nivel: 'erro',
    metodo: req.method,
    caminho: (req.originalUrl || req.path).split('?')[0],
    status,
    mensagem: err.message,
    timestamp: new Date().toISOString(),
  }))

  res.status(status).json({
    erro: IS_PROD ? mensagem : err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
})

// =============================================================
//  INICIALIZAÇÃO DO SERVIDOR
// =============================================================

app.listen(PORT, async () => {
  const env    = process.env.NODE_ENV || 'development'
  const client = process.env.CLIENT_URL || 'http://localhost:5173'
  const W      = 52 // largura interna da caixa

  const line = (label, value) => {
    const content = `  ${label.padEnd(10)}: ${value}`
    return `| ${content.padEnd(W)} |`
  }

  const divider   = `+${'-'.repeat(W + 2)}+`
  const title     = 'INDIOS CHURRASCO GOURMET  -  API'
  const titleLine = `| ${title.padStart(Math.floor((W + title.length) / 2)).padEnd(W)} |`

  // Verificar banco de dados
  let dbStatus = 'FALHA'
  try {
    const pool = require('./config/database')
    const conn = await pool.connect()
    conn.release()
    dbStatus = 'PostgreSQL/Supabase -- conectado'
  } catch (err) {
    dbStatus = `FALHA -- ${err.message.substring(0, 28)}`
  }

  // Verificar API Focus NFe
  let focusStatus = 'nao configurado'
  try {
    const fiscalConfig = require('./config/fiscal')
    const focusClient  = require('./services/FocusNFeClient')
    focusClient.setToken(fiscalConfig.API_TOKEN)
    const ok = await focusClient.ping()
    focusStatus = ok
      ? `${fiscalConfig.ENV} -- acessivel`
      : `${fiscalConfig.ENV} -- sem resposta`
  } catch {
    focusStatus = 'FALHA -- token ou configuracao ausente'
  }

  console.log('')
  console.log(divider)
  console.log(titleLine)
  console.log(divider)
  console.log(line('Porta',    String(PORT)))
  console.log(line('Ambiente', env))
  console.log(line('Cliente',  client))
  console.log(line('Database', dbStatus))
  console.log(line('Focus NFe', focusStatus))
  console.log(divider)
  console.log('')
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('[Server] SIGTERM recebido. Encerrando servidor')
  process.exit(0)
})

process.on('SIGINT', () => {
  console.log('[Server] SIGINT recebido. Encerrando servidor')
  process.exit(0)
})
