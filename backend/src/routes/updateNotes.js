// =============================================================
//  routes/updateNotes.js
//
//  GET  /api/update-notes/latest         — nota mais recente (minor/major)
//  GET  /api/update-notes/version/:versao — nota de versão específica
//  GET  /api/update-notes                — histórico de notas ativas
//  POST /api/update-notes                — cria/atualiza nota (admin)
// =============================================================

const router = require('express').Router()
const ctrl   = require('../controllers/updateNotesController')
const { requireAuth } = require('../middlewares/authMiddleware')
const { validarUpdateNote } = require('../middlewares/validators')
const { rateLimitConfig } = require('../middlewares/rateLimiters')

router.get('/latest',          ctrl.getLatest)
router.get('/version/:versao', ctrl.getByVersion)
router.get('/',                ctrl.listar)
// Criar/atualizar nota exige autenticação; leitura é pública
router.post('/',               requireAuth, rateLimitConfig, validarUpdateNote, ctrl.upsert)

module.exports = router
