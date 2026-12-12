// =============================================================
//  routes/pedidos.js
//
//  GET    /api/pedidos                   → listar todos (aceita query: status, periodo, busca)
//  GET    /api/pedidos/ativos            → listar preparando + prontos (fila ativa)
//  GET    /api/pedidos/:id               → buscar um pedido
//  POST   /api/pedidos                   → criar novo pedido
//  PATCH  /api/pedidos/:id/adicionar-itens → adicionar novos itens ao pedido
//  PATCH  /api/pedidos/:id/pronto        → marcar como pronto (cozinha finalizou)
//  PATCH  /api/pedidos/:id/finalizar     → finalizar — registra entrega + pagamento (OBRIGATÓRIO)
//  PATCH  /api/pedidos/:id/cancelar      → cancelar pedido
//  DELETE /api/pedidos/:id               → excluir do histórico
// =============================================================

const router            = require('express').Router()
const pedidosController = require('../controllers/pedidosController')
const { validarPedido, validarAdicionarItens, validarPagamento, validarIdParam } = require('../middlewares/validators')
const { requireAuth } = require('../middlewares/authMiddleware')

// Todas as rotas de pedidos exigem autenticação
router.use(requireAuth)

router.get('/',                                         pedidosController.listar)
router.get('/ativos',                                   pedidosController.listarAtivos)
router.get('/:id',     validarIdParam(),                pedidosController.buscarPorId)
router.post('/',            validarPedido,              pedidosController.criar)
router.patch('/:id/adicionar-itens', validarIdParam(), validarAdicionarItens, pedidosController.adicionarItens)
router.patch('/:id/pronto', validarIdParam(),           pedidosController.marcarPronto)
router.patch('/:id/finalizar', validarIdParam(), validarPagamento, pedidosController.finalizar)
router.patch('/:id/cancelar', validarIdParam(),         pedidosController.cancelar)
router.delete('/:id',  validarIdParam(),                pedidosController.excluir)

module.exports = router
