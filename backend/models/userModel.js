// backend/models/userModel.js

const db = require('../config/db');

const User = {};

// Método para criar a tabela de usuários
User.createTable = () => {
    const sql = `
        CREATE TABLE IF NOT EXISTS usuarios (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nome VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            senha VARCHAR(255) NOT NULL,
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    db.query(sql, (err) => {
        if (err) throw err;
        console.log("Tabela 'usuarios' criada ou já existente.");
    });
};

// Método para criar um novo usuário
User.create = (newUser, result) => {
    db.query("INSERT INTO usuarios SET ?", newUser, (err, res) => {
        if (err) {
            console.log("Erro: ", err);
            result(err, null);
            return;
        }
        result(null, res);
    });
};

// Método para encontrar um usuário pelo e-mail
User.findByEmail = (email, result) => {
    db.query("SELECT * FROM usuarios WHERE email = ?", [email], (err, res) => {
        if (err) {
            console.log("Erro: ", err);
            result(err, null);
            return;
        }
        if (res.length) {
            result(null, res[0]);
            return;
        }
        result(null, null);
    });
};

// Novo: Método para atualizar e-mail
User.updateEmail = (id, newEmail, result) => {
    db.query("UPDATE usuarios SET email = ? WHERE id = ?", [newEmail, id], (err, res) => {
        if (err) {
            console.log("Erro: ", err);
            result(err, null);
            return;
        }
        result(null, res);
    });
};

// Novo: Método para atualizar senha
User.updatePassword = (id, newPassword, result) => {
    db.query("UPDATE usuarios SET senha = ? WHERE id = ?", [newPassword, id], (err, res) => {
        if (err) {
            console.log("Erro: ", err);
            result(err, null);
            return;
        }
        result(null, res);
    });
};

module.exports = User;
