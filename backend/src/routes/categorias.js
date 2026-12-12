// =============================================================
//  routes/categorias.js
//
//  GET    /api/categorias      → listar todas
//  POST   /api/categorias      → criar nova
//  DELETE /api/categorias/:id  → remover
// =============================================================

const router               = require('express').Router()
const categoriasController = require('../controllers/categoriasController')
const { validarCategoria, validarIdParam } = require('../middlewares/validators')
const { requireAuth } = require('../middlewares/authMiddleware')

// Todas as rotas de categorias exigem autenticação
router.use(requireAuth)

router.get('/',      categoriasController.listar)
router.post('/',     validarCategoria, categoriasController.criar)
router.delete('/:id', validarIdParam(), categoriasController.remover)

module.exports = router
