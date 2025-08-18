// backend/routes/promocoes.js

const express = require('express');
const router = express.Router();
const promocoesController = require('../controllers/promocoesController');

// Rota para buscar todas as promoções ativas
// GET /api/promocoes/ativas
router.get('/ativas', promocoesController.getActivePromocoes);

// Rota para buscar todas as promoções (para o painel)
// GET /api/promocoes
router.get('/', promocoesController.getAllPromocoes);

// Rota para criar uma nova promoção
// POST /api/promocoes
router.post('/', promocoesController.createPromocao);

// Rota para atualizar uma promoção existente
// PUT /api/promocoes/:id
router.put('/:id', promocoesController.updatePromocao);

// Rota para deletar uma promoção
// DELETE /api/promocoes/:id
router.delete('/:id', promocoesController.deletePromocao);


module.exports = router;
