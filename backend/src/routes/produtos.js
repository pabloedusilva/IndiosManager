// =============================================================
//  routes/produtos.js
//
//  GET    /api/produtos                  → listar todos
//  GET    /api/produtos/:id              → buscar um
//  POST   /api/produtos                  → criar
//  PUT    /api/produtos/:id              → editar completo
//  PATCH  /api/produtos/:id/disponibilidade → ativar/desativar
//  DELETE /api/produtos/:id              → remover
// =============================================================

const router             = require('express').Router()
const produtosController = require('../controllers/produtosController')
const { validarProduto, validarIdParam } = require('../middlewares/validators')
const { requireAuth } = require('../middlewares/authMiddleware')

// Todas as rotas de produtos exigem autenticação
router.use(requireAuth)

router.get('/',                             produtosController.listar)
router.get('/:id',       validarIdParam(),  produtosController.buscarPorId)
router.post('/',         validarProduto,    produtosController.criar)
router.put('/:id',       validarIdParam(), validarProduto, produtosController.editar)
router.patch('/:id/disponibilidade', validarIdParam(), produtosController.toggleDisponibilidade)
router.delete('/:id',    validarIdParam(),  produtosController.remover)

module.exports = router
