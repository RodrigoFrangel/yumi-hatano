// backend/controllers/userController.js

const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

// Atualizar e-mail do usuário
exports.updateEmail = (req, res) => {
    const userId = req.params.id;
    const { newEmail } = req.body;

    if (!newEmail) {
        return res.status(400).send({ message: "O novo e-mail é obrigatório." });
    }

    User.updateEmail(userId, newEmail, (err, result) => {
        if (err) {
            return res.status(500).send({ message: "Erro ao atualizar o e-mail." });
        }
        if (result.affectedRows === 0) {
            return res.status(404).send({ message: "Usuário não encontrado." });
        }
        res.status(200).send({ message: "E-mail atualizado com sucesso." });
    });
};

// Redefinir (atualizar) a senha do usuário
exports.updatePassword = async (req, res) => {
    const userId = req.params.id;
    const { newPassword } = req.body;

    if (!newPassword) {
        return res.status(400).send({ message: "A nova senha é obrigatória." });
    }

    // Criptografa a nova senha
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    User.updatePassword(userId, hashedPassword, (err, result) => {
        if (err) {
            return res.status(500).send({ message: "Erro ao redefinir a senha." });
        }
        if (result.affectedRows === 0) {
            return res.status(404).send({ message: "Usuário não encontrado." });
        }
        res.status(200).send({ message: "Senha redefinida com sucesso." });
    });
};
