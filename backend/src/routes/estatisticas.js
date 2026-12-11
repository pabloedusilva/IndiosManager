// =============================================================
//  routes/estatisticas.js
//  Rotas de estatísticas mensais e relatórios PDF
// =============================================================

const express = require('express')
const router = express.Router()

// Importar controllers
const {
  inicio,
  listarMeses,
  estatisticasMensal,
  sincronizar,
  listarSnapshots,
  listarRelatorios,
  gerarRelatorio,
  downloadRelatorio,
} = require('../controllers/estatisticasController')

// ── Rotas de Estatísticas ─────────────────────────────────────
router.get('/inicio',                    inicio)
router.get('/meses',                     listarMeses)
router.get('/mensal',                    estatisticasMensal)
router.post('/sincronizar',              sincronizar)
router.get('/snapshots',                 listarSnapshots)

// ── Rotas de Relatórios ───────────────────────────────────────
router.get('/relatorios',                listarRelatorios)
router.post('/relatorio/:mes/gerar',     gerarRelatorio)
router.get('/relatorio/:mes/download',   downloadRelatorio)

module.exports = router
