// =============================================================
//  middlewares/errorHandler.js
//
//  Middleware global de tratamento de erros.
//  Captura qualquer erro passado via next(err) e responde
//  com JSON padronizado, nunca expondo stack em produção.
// =============================================================

const errorHandler = (err, req, res, _next) => {
  const status = err.status ?? err.statusCode ?? 500
  const isProd = process.env.NODE_ENV === 'production'

  console.error(JSON.stringify({
    nivel: 'erro',
    metodo: req.method,
    caminho: (req.originalUrl || req.path).split('?')[0],
    status,
    mensagem: err.message,
    timestamp: new Date().toISOString(),
  }))

  res.status(status).json({
    success: false,
    message: isProd && status >= 500
      ? 'Erro interno do servidor.'
      : isProd && !err.exporMensagem
        ? 'Requisição inválida.'
        : err.message,
    ...(isProd ? {} : { stack: err.stack }),
  })
}

module.exports = errorHandler
