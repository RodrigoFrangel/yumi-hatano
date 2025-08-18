// backend/routes/auth.js

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);
router.post('/register', authController.register);

// Nova rota para "Esqueci minha senha"
router.post('/forgot-password', authController.forgotPassword);

module.exports = router;
