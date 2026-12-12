// =============================================================
//  routes/dashboard.js
//
//  GET  /api/dashboard/resumo    → estatísticas do dia:
//                                    totalPedidosHoje, faturamentoHoje,
//                                    preparando, prontos, finalizados, cancelados
// =============================================================

const router               = require('express').Router()
const dashboardController  = require('../controllers/dashboardController')
const { requireAuth } = require('../middlewares/authMiddleware')

// Dashboard exige autenticação (dados financeiros do dia)
router.use(requireAuth)

router.get('/resumo', dashboardController.resumo)

module.exports = router
