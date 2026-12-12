// =============================================================
//  middlewares/validators.js
//
//  Validações de entrada usando express-validator, mais
//  helpers puros (id, mês, busca) reutilizados por controllers
//  e models. Cada cadeia valida o body e responde 422 se
//  inválido, no formato { success, message, errors } atual.
// =============================================================

const { body, validationResult } = require('express-validator')

// ── Tetos de validação (valores bem acima do uso real) ───────
const MAX_ITENS_PEDIDO = 100
const MAX_QUANTIDADE_ITEM = 999
const MAX_PRECO = 100000 // R$ 100 mil por produto/item
const MAX_VALOR_PAGAMENTO = 1000000 // R$ 1 milhão

// ── Helpers puros ─────────────────────────────────────────────

// ID inteiro positivo (aceita número ou string numérica).
// Retorna o número ou null se inválido.
function parseIdPositivo(valor) {
  if (typeof valor === 'number') {
    return Number.isInteger(valor) && valor > 0 && valor <= 2147483647 ? valor : null
  }
  if (typeof valor !== 'string' || !/^\d+$/.test(valor.trim())) return null
  const numero = Number(valor.trim())
  return numero > 0 && numero <= 2147483647 ? numero : null
}

// Validar se um UUID é válido (formato: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)
function isValidUUID(valor) {
  if (typeof valor !== 'string') return false
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  return uuidRegex.test(valor)
}

// Middleware: exige req.params[nome] como ID (inteiro positivo OU UUID)
// e normaliza o parâmetro para número quando for inteiro.
function validarIdParam(nome = 'id') {
  return (req, res, next) => {
    const valor = req.params[nome]
    
    // Tentar validar como inteiro positivo primeiro
    const id = parseIdPositivo(valor)
    if (id !== null) {
      req.params[nome] = id
      return next()
    }
    
    // Se não for inteiro, tentar validar como UUID
    if (isValidUUID(valor)) {
      // UUID válido, manter como string
      return next()
    }
    
    // Nenhum formato válido
    return res.status(400).json({ success: false, message: 'ID inválido.' })
  }
}

// Mês no formato YYYY-MM com mês real (01-12) e ano plausível.
function mesValido(valor) {
  if (typeof valor !== 'string') return false
  const match = valor.match(/^(\d{4})-(0[1-9]|1[0-2])$/)
  if (!match) return false
  const ano = Number(match[1])
  return ano >= 2000 && ano <= 2100
}

// Inteiro de query com valor padrão e teto (clamp, sem rejeitar).
function clampInteiro(valor, padrao, minimo, maximo) {
  const numero = parseInt(valor, 10)
  if (!Number.isFinite(numero)) return padrao
  return Math.min(maximo, Math.max(minimo, numero))
}

// Escapa curingas do LIKE/ILIKE para a busca ser literal.
function escaparLike(texto) {
  return String(texto).replace(/[\\%_]/g, (c) => `\\${c}`)
}

// Normaliza texto de busca de query: string aparada com teto,
// ou undefined quando ausente/vazia/tipo errado.
function textoBusca(valor, maximo = 100) {
  if (typeof valor !== 'string') return undefined
  const texto = valor.trim().slice(0, maximo)
  return texto || undefined
}

// ── Cadeias express-validator ─────────────────────────────────

// Middleware que aplica o resultado das validações
const aplicarValidacao = (req, res, next) => {
  const erros = validationResult(req)
  if (!erros.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Dados inválidos.',
      errors: erros.array().map((e) => ({ campo: e.path, mensagem: e.msg })),
    })
  }
  next()
}

// ── Produto ───────────────────────────────────────────────────
const validarProduto = [
  body('nome')
    .isString().withMessage('Nome deve ser um texto.')
    .trim()
    .notEmpty().withMessage('Nome é obrigatório.')
    .isLength({ max: 100 }).withMessage('Nome deve ter no máximo 100 caracteres.'),

  body('descricao')
    .optional({ nullable: true })
    .isString().withMessage('Descrição deve ser um texto.')
    .isLength({ max: 500 }).withMessage('Descrição deve ter no máximo 500 caracteres.'),

  body('categoriaId')
    .optional({ nullable: true })
    .isInt({ min: 1 }).withMessage('Categoria ID deve ser um número inteiro positivo.'),

  body('preco')
    .notEmpty().withMessage('Preço é obrigatório.')
    .isFloat({ min: 0.01, max: MAX_PRECO }).withMessage('Preço deve ser maior que zero.'),

  body('ncm')
    .isString().withMessage('NCM deve ser um texto.')
    .trim()
    .notEmpty().withMessage('NCM é obrigatório.')
    .matches(/^\d{8}$/).withMessage('NCM deve ter exatamente 8 dígitos numéricos.'),

  body('imagem')
    .optional({ nullable: true })
    .isString().withMessage('Imagem deve ser um texto.')
    .isLength({ max: 2048 }).withMessage('Imagem deve ter no máximo 2048 caracteres.'),

  body('disponivel')
    .optional()
    .isBoolean().withMessage('Disponível deve ser true ou false.'),

  body('ordem')
    .optional()
    .isInt({ min: 0, max: 10000 }).withMessage('Ordem deve ser um inteiro entre 0 e 10000.'),

  aplicarValidacao,
]

// ── Categoria ─────────────────────────────────────────────────
const validarCategoria = [
  body('nome')
    .isString().withMessage('Nome da categoria deve ser um texto.')
    .trim()
    .notEmpty().withMessage('Nome da categoria é obrigatório.')
    .isLength({ max: 80 }).withMessage('Nome da categoria deve ter no máximo 80 caracteres.'),

  aplicarValidacao,
]

// ── Itens de pedido (criar e adicionar) ───────────────────────
// nomeProduto/precoUnitario são opcionais: o servidor busca
// nome e preço atuais do produto (não confia no cliente).
const validarItens = [
  body('itens')
    .isArray({ min: 1, max: MAX_ITENS_PEDIDO })
    .withMessage(`O pedido deve conter de 1 a ${MAX_ITENS_PEDIDO} itens.`),

  body('itens.*.produtoId')
    .notEmpty().withMessage('ID do produto é obrigatório.')
    .isInt({ min: 1 }).withMessage('ID do produto deve ser um número inteiro positivo.'),

  body('itens.*.nomeProduto')
    .optional()
    .isString().withMessage('Nome do produto deve ser um texto.')
    .isLength({ max: 100 }).withMessage('Nome do produto deve ter no máximo 100 caracteres.'),

  body('itens.*.quantidade')
    .isInt({ min: 1, max: MAX_QUANTIDADE_ITEM })
    .withMessage(`Quantidade deve ser um inteiro entre 1 e ${MAX_QUANTIDADE_ITEM}.`),

  body('itens.*.precoUnitario')
    .optional()
    .isFloat({ min: 0.01, max: MAX_PRECO }).withMessage('Preço unitário deve ser maior que zero.'),
]

// ── Pedido ────────────────────────────────────────────────────
const validarPedido = [
  body('nomeCliente')
    .isString().withMessage('Nome do cliente deve ser um texto.')
    .trim()
    .notEmpty().withMessage('Nome do cliente é obrigatório.')
    .isLength({ max: 100 }).withMessage('Nome deve ter no máximo 100 caracteres.'),

  body('observacoes')
    .optional({ nullable: true })
    .isString().withMessage('Observações devem ser um texto.')
    .isLength({ max: 300 }).withMessage('Observações devem ter no máximo 300 caracteres.'),

  ...validarItens,

  aplicarValidacao,
]

// ── Adicionar Itens ao Pedido ─────────────────────────────────
const validarAdicionarItens = [
  ...validarItens,

  aplicarValidacao,
]

// ── Pagamento (rota /finalizar) ───────────────────────────────
const FORMAS_VALIDAS = ['pix', 'credito', 'debito', 'dinheiro']

const validarPagamento = [
  body('formaPagamento')
    .isString().withMessage('Forma de pagamento deve ser um texto.')
    .notEmpty().withMessage('Forma de pagamento é obrigatória.')
    .isIn(FORMAS_VALIDAS).withMessage(`Forma de pagamento deve ser uma de: ${FORMAS_VALIDAS.join(', ')}.`),

  body('valorRecebido')
    .notEmpty().withMessage('Valor recebido é obrigatório.')
    .isFloat({ min: 0.01, max: MAX_VALOR_PAGAMENTO })
    .withMessage('Valor recebido deve ser maior que zero.'),

  body('troco')
    .notEmpty().withMessage('Troco é obrigatório (pode ser 0).')
    .isFloat({ min: 0, max: MAX_VALOR_PAGAMENTO }).withMessage('Troco não pode ser negativo.'),

  body('cpfCliente')
    .optional({ nullable: true })
    .isString().withMessage('CPF deve ser um texto.')
    .trim()
    .isLength({ max: 14 }).withMessage('CPF deve ter no máximo 14 caracteres.'),

  body('observacoes')
    .optional({ nullable: true })
    .isString().withMessage('Observações devem ser um texto.')
    .isLength({ max: 300 }).withMessage('Observações devem ter no máximo 300 caracteres.'),

  aplicarValidacao,
]

// ── Update note (POST /api/update-notes) ──────────────────────
const validarListaTextos = (campo) => body(campo)
  .optional()
  .isArray({ max: 50 }).withMessage(`${campo} deve ser uma lista com no máximo 50 itens.`)
  .custom((lista) => lista.every((item) => typeof item === 'string' && item.length <= 500))
  .withMessage(`Cada item de ${campo} deve ser um texto de até 500 caracteres.`)

const validarUpdateNote = [
  body('versao')
    .isString().withMessage('Versão deve ser um texto.')
    .trim()
    .notEmpty().withMessage('Versão é obrigatória.')
    .isLength({ max: 20 }).withMessage('Versão deve ter no máximo 20 caracteres.')
    .matches(/^[0-9A-Za-z.-]+$/).withMessage('Versão contém caracteres inválidos.'),

  body('tipo')
    .isString().withMessage('Tipo deve ser um texto.')
    .isIn(['major', 'minor', 'patch']).withMessage('tipo deve ser: major, minor ou patch.'),

  body('titulo')
    .isString().withMessage('Título deve ser um texto.')
    .trim()
    .notEmpty().withMessage('Título é obrigatório.')
    .isLength({ max: 120 }).withMessage('Título deve ter no máximo 120 caracteres.'),

  body('descricao')
    .isString().withMessage('Descrição deve ser um texto.')
    .trim()
    .notEmpty().withMessage('Descrição é obrigatória.')
    .isLength({ max: 2000 }).withMessage('Descrição deve ter no máximo 2000 caracteres.'),

  validarListaTextos('melhorias'),
  validarListaTextos('correcoes'),

  body('imagem')
    .optional({ nullable: true })
    .isString().withMessage('Imagem deve ser um texto.')
    .isLength({ max: 2048 }).withMessage('Imagem deve ter no máximo 2048 caracteres.'),

  body('ativo')
    .optional()
    .custom((valor) => [true, false, 0, 1, 'true', 'false'].includes(valor))
    .withMessage('Ativo deve ser true ou false.'),

  aplicarValidacao,
]

module.exports = {
  validarProduto,
  validarCategoria,
  validarPedido,
  validarAdicionarItens,
  validarPagamento,
  validarUpdateNote,
  parseIdPositivo,
  isValidUUID,
  validarIdParam,
  mesValido,
  clampInteiro,
  escaparLike,
  textoBusca,
}
