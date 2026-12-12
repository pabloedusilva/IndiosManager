// ════════════════════════════════════════════════════════════════════════════
// routes/notasFiscais.js — Rotas de Notas Fiscais
// ════════════════════════════════════════════════════════════════════════════
// Endpoints protegidos por autenticação para gerenciar notas fiscais.
// ════════════════════════════════════════════════════════════════════════════

const express = require('express')
const router = express.Router()
const notasFiscaisController = require('../controllers/notasFiscaisController')
const { rateLimitEmissao, rateLimitCancelamento, rateLimitConsultaStatus, rateLimitPesado } = require('../middlewares/rateLimiters')
const { validarIdParam } = require('../middlewares/validators')
const { validarEmissaoNFe, validarCancelamento } = require('../middlewares/fiscalValidators')
const { requireAuth } = require('../middlewares/authMiddleware')

// Aplicar autenticação em todas as rotas
router.use(requireAuth)

/**
 * @route   GET /api/notas-fiscais
 * @desc    Listar notas fiscais com filtros
 * @access  Private
 * @query   status, periodo, busca, limite, pagina
 */
router.get('/', notasFiscaisController.listar)

/**
 * @route   GET /api/notas-fiscais/estatisticas
 * @desc    Obter estatísticas das notas
 * @access  Private
 */
router.get('/estatisticas', notasFiscaisController.obterEstatisticas)

/**
 * @route   GET /api/notas-fiscais/estatisticas/:periodo
 * @desc    Obter estatísticas por período específico
 * @access  Private
 * @params  periodo (formato YYYY-MM, ex: 2024-01)
 */
router.get('/estatisticas/:periodo', notasFiscaisController.obterEstatisticasPorPeriodo)

/**
 * @route   GET /api/notas-fiscais/download-danfes/:periodo
 * @desc    Download de todas as DANFEs do período em ZIP
 * @access  Private
 * @params  periodo (formato YYYY-MM, ex: 2024-01)
 * @important Esta rota DEVE vir antes de /:id para evitar conflito de rotas
 */
router.get('/download-danfes/:periodo', rateLimitPesado, notasFiscaisController.downloadDanfesMes)

/**
 * @route   GET /api/notas-fiscais/download-xmls/:periodo
 * @desc    Download de todos os XMLs do período em ZIP
 * @access  Private
 * @params  periodo (formato YYYY-MM, ex: 2024-01)
 * @important Esta rota DEVE vir antes de /:id para evitar conflito de rotas
 */
router.get('/download-xmls/:periodo', rateLimitPesado, notasFiscaisController.downloadXmlsMes)

/**
 * @route   GET /api/notas-fiscais/impostos/:periodo
 * @desc    Calcular impostos aproximados de todas as notas do período
 * @access  Private
 * @params  periodo (formato YYYY-MM, ex: 2024-01)
 * @important Esta rota DEVE vir antes de /:id para evitar conflito de rotas
 */
router.get('/impostos/:periodo', rateLimitPesado, notasFiscaisController.calcularImpostosPeriodo)

/**
 * @route   GET /api/notas-fiscais/:id
 * @desc    Buscar nota por ID
 * @access  Private
 * @important Esta rota deve vir DEPOIS das rotas específicas (estatisticas, download-danfes, download-xmls, impostos, etc)
 */
router.get('/:id', validarIdParam(), notasFiscaisController.buscarPorId)

/**
 * @route   POST /api/notas-fiscais
 * @desc    Emitir nova nota fiscal
 * @access  Private
 * @body    { pedidoId, cpfDestinatario?, ufDestinatario?, observacoes? }
 */
router.post('/', rateLimitEmissao, validarEmissaoNFe, notasFiscaisController.emitir)

/**
 * @route   GET /api/notas-fiscais/:id/status-rapido
 * @desc    Consultar status rápido (apenas banco, sem API)
 * @access  Private
 */
router.get('/:id/status-rapido', validarIdParam(), notasFiscaisController.consultarStatusRapido)

/**
 * @route   GET /api/notas-fiscais/:id/impostos
 * @desc    Calcular impostos aproximados de uma nota específica
 * @access  Private
 */
router.get('/:id/impostos', validarIdParam(), rateLimitPesado, notasFiscaisController.calcularImpostosNota)

/**
 * @route   POST /api/notas-fiscais/:id/consultar-status
 * @desc    Consultar status na SEFAZ
 * @access  Private
 */
router.post('/:id/consultar-status', validarIdParam(), rateLimitConsultaStatus, notasFiscaisController.consultarStatus)

/**
 * @route   POST /api/notas-fiscais/consultar-status-batch
 * @desc    Consultar status de múltiplas notas em batch
 * @access  Private
 * @body    { notasIds: [1, 2, 3] }
 */
router.post('/consultar-status-batch', rateLimitConsultaStatus, notasFiscaisController.consultarStatusBatch)

/**
 * @route   POST /api/notas-fiscais/:id/cancelar
 * @desc    Cancelar nota fiscal
 * @access  Private (Admin only)
 * @body    { motivo }
 */
router.post('/:id/cancelar', validarIdParam(), rateLimitCancelamento, validarCancelamento, notasFiscaisController.cancelar)

/**
 * @route   GET /api/notas-fiscais/:id/xml
 * @desc    Download XML da nota
 * @access  Private
 */
router.get('/:id/xml', validarIdParam(), rateLimitPesado, notasFiscaisController.downloadXML)

/**
 * @route   GET /api/notas-fiscais/:id/danfe
 * @desc    Download DANFE (PDF) da nota
 * @access  Private
 */
router.get('/:id/danfe', validarIdParam(), rateLimitPesado, notasFiscaisController.downloadDANFE)

module.exports = router
