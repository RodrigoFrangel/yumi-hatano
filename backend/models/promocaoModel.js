// backend/models/promocaoModel.js

const db = require('../config/db');

// O model é responsável pela interação direta com o banco de dados.

const Promocao = {};

// Método para criar a tabela (executar uma vez)
Promocao.createTable = () => {
    const sql = `
        CREATE TABLE IF NOT EXISTS promocoes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            ativa BOOLEAN DEFAULT true,
            data_inicio DATE,
            data_fim DATE,
            titulo VARCHAR(255) NOT NULL,
            mensagem TEXT NOT NULL,
            tipo_desconto ENUM('R$', '%', 'cupom'),
            valor_desconto DECIMAL(10, 2),
            cupom VARCHAR(50),
            criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    db.query(sql, (err, result) => {
        if (err) throw err;
        console.log("Tabela 'promocoes' criada ou já existente.");
    });
};

// Método para buscar promoções ativas e dentro do período
Promocao.findActive = (result) => {
    const today = new Date().toISOString().slice(0, 10); // Formato YYYY-MM-DD
    const sql = `
        SELECT * FROM promocoes 
        WHERE ativa = true 
        AND (data_inicio IS NULL OR data_inicio <= ?)
        AND (data_fim IS NULL OR data_fim >= ?)
    `;
    db.query(sql, [today, today], (err, res) => {
        if (err) {
            console.log("Erro: ", err);
            result(err, null);
            return;
        }
        console.log("Promoções ativas encontradas: ", res);
        result(null, res);
    });
};

// Método para buscar todas as promoções
Promocao.findAll = (result) => {
    db.query("SELECT * FROM promocoes ORDER BY criado_em DESC", (err, res) => {
        if(err) {
            console.log("Erro: ", err);
            result(err, null);
            return;
        }
        console.log("Promoções encontradas: ", res);
        result(null, res);
    });
};


// Método para criar uma nova promoção
Promocao.create = (novaPromocao, result) => {
    db.query("INSERT INTO promocoes SET ?", novaPromocao, (err, res) => {
        if (err) {
            console.log("Erro ao criar promoção: ", err);
            result(err, null);
            return;
        }
        console.log("Promoção criada com sucesso: ", { id: res.insertId, ...novaPromocao });
        result(null, res);
    });
};

// Método para atualizar uma promoção pelo ID
Promocao.update = (id, promocao, result) => {
    const sql = "UPDATE promocoes SET ativa = ?, data_inicio = ?, data_fim = ?, titulo = ?, mensagem = ?, tipo_desconto = ?, valor_desconto = ?, cupom = ? WHERE id = ?";
    
    db.query(sql, [promocao.ativa, promocao.data_inicio, promocao.data_fim, promocao.titulo, promocao.mensagem, promocao.tipo_desconto, promocao.valor_desconto, promocao.cupom, id], (err, res) => {
        if (err) {
            console.log("Erro ao atualizar: ", err);
            result(err, null);
            return;
        }

        if (res.affectedRows == 0) {
            // Não encontrou a promoção com o ID
            result({ kind: "not_found" }, null);
            return;
        }

        console.log("Promoção atualizada: ", { id: id, ...promocao });
        result(null, { id: id, ...promocao });
    });
};

// Método para remover uma promoção pelo ID
Promocao.delete = (id, result) => {
    db.query("DELETE FROM promocoes WHERE id = ?", id, (err, res) => {
        if (err) {
            console.log("Erro ao deletar: ", err);
            result(err, null);
            return;
        }

        if (res.affectedRows == 0) {
            // Não encontrou a promoção com o ID
            result({ kind: "not_found" }, null);
            return;
        }

        console.log("Promoção deletada com id: ", id);
        result(null, res);
    });
};


// Não se esqueça de chamar Promocao.createTable() em algum lugar na inicialização do seu app
// para garantir que a tabela exista. Pode ser no server.js após a conexão com o DB.

module.exports = Promocao;
