// backend/controllers/authController.js

const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// ... função de login ...
exports.login = (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).send({ message: "E-mail e senha são obrigatórios." });
    }
    User.findByEmail(email, async (err, user) => {
        if (err) return res.status(500).send({ message: "Erro no servidor." });
        if (!user) return res.status(404).send({ message: "Usuário não encontrado." });
        
        const isPasswordMatch = await bcrypt.compare(password, user.senha);
        if (!isPasswordMatch) return res.status(401).send({ message: "Senha inválida." });

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '8h' });
        res.status(200).send({
            message: "Login bem-sucedido!",
            token: token,
            user: { id: user.id, nome: user.nome, email: user.email }
        });
    });
};

// ... função de registro ...
exports.register = async (req, res) => {
    const { nome, email, password } = req.body;
    if (!nome || !email || !password) {
        return res.status(400).send({ message: "Todos os campos são obrigatórios." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { nome: nome, email: email, senha: hashedPassword };
    User.create(newUser, (err, result) => {
        if (err) return res.status(500).send({ message: "Erro ao registrar usuário." });
        res.status(201).send({ message: "Usuário registrado com sucesso!", userId: result.insertId });
    });
};

// Novo: Função de "Esqueci minha senha"
exports.forgotPassword = (req, res) => {
    const { email } = req.body;
    User.findByEmail(email, (err, user) => {
        if (err || !user) {
            // Enviamos uma mensagem de sucesso mesmo se o e-mail não existir
            // para não dar dicas a possíveis atacantes.
            return res.status(200).send({ message: "Se um usuário com este e-mail existir, um link de redefinição foi enviado." });
        }

        // --- Lógica de envio de e-mail real viria aqui ---
        // 1. Gerar um token de redefinição de senha (ex: usando crypto.randomBytes)
        // 2. Salvar o token e sua data de expiração no banco de dados, associado ao usuário
        // 3. Usar um serviço como Nodemailer, SendGrid, etc., para enviar o e-mail com o link
        console.log(`(Simulação) Enviando e-mail de redefinição para ${email}`);
        // ----------------------------------------------------

        res.status(200).send({ message: "Se um usuário com este e-mail existir, um link de redefinição foi enviado." });
    });
};
