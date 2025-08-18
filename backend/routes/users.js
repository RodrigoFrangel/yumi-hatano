// backend/routes/users.js

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Rota para atualizar e-mail
// PUT /api/users/:id/email
router.put('/:id/email', userController.updateEmail);

// Rota para atualizar senha
// PUT /api/users/:id/password
router.put('/:id/password', userController.updatePassword);

module.exports = router;
