// =============================================================
//  routes/auth.js — Rotas de autenticação
// =============================================================

const express = require('express')
const router  = express.Router()

const { login, logout, me, atualizarConfiguracoes } = require('../controllers/authController')
const { requireAuth, authRateLimiter } = require('../middlewares/authMiddleware')
const { rateLimitConfig } = require('../middlewares/rateLimiters')

// Aplicar rate limiter apenas nas rotas de login (anti brute-force)
router.post('/login',          authRateLimiter, login)
router.post('/logout',         logout)
router.get('/me',              requireAuth, me)
router.put('/configuracoes',   requireAuth, rateLimitConfig, atualizarConfiguracoes)

module.exports = router
