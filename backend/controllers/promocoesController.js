// backend/controllers/promocoesController.js

const Promocao = require('../models/promocaoModel');

// Buscar todas as promoções ativas para o site público
exports.getActivePromocoes = (req, res) => {
    Promocao.findActive((err, promocoes) => {
        if (err) {
            res.status(500).send({ message: err.message || "Ocorreu um erro ao buscar as promoções ativas." });
        } else {
            res.json(promocoes);
        }
    });
};

// Buscar TODAS as promoções para o painel de controle
exports.getAllPromocoes = (req, res) => {
    Promocao.findAll((err, promocoes) => {
        if (err) {
            res.status(500).send({ message: err.message || "Ocorreu um erro ao buscar todas as promoções." });
        } else {
            res.json(promocoes);
        }
    });
};

// Criar uma nova promoção
exports.createPromocao = (req, res) => {
    // Validação simples dos dados de entrada
    if (!req.body.titulo || !req.body.mensagem) {
        return res.status(400).send({ message: "Título e mensagem são obrigatórios!" });
    }

    const novaPromocao = {
        ativa: req.body.ativa,
        data_inicio: req.body.data_inicio,
        data_fim: req.body.data_fim,
        titulo: req.body.titulo,
        mensagem: req.body.mensagem,
        tipo_desconto: req.body.tipo_desconto, // 'R$', '%' ou 'cupom'
        valor_desconto: req.body.valor_desconto,
        cupom: req.body.cupom
    };

    Promocao.create(novaPromocao, (err, result) => {
        if (err) {
            res.status(500).send({ message: err.message || "Ocorreu um erro ao criar a promoção." });
        } else {
            res.status(201).send({ id: result.insertId, ...novaPromocao });
        }
    });
};

// Atualizar uma promoção
exports.updatePromocao = (req, res) => {
    const promocaoId = req.params.id;

    if (!req.body) {
        return res.status(400).send({ message: "Os dados para atualização não podem estar vazios." });
    }

    const promocaoAtualizada = {
        ativa: req.body.ativa,
        data_inicio: req.body.data_inicio,
        data_fim: req.body.data_fim,
        titulo: req.body.titulo,
        mensagem: req.body.mensagem,
        tipo_desconto: req.body.tipo_desconto,
        valor_desconto: req.body.valor_desconto,
        cupom: req.body.cupom
    };

    Promocao.update(promocaoId, promocaoAtualizada, (err, result) => {
        if (err) {
            if (err.kind === "not_found") {
                res.status(404).send({ message: `Promoção com id ${promocaoId} não encontrada.` });
            } else {
                res.status(500).send({ message: `Erro ao atualizar a promoção com id ${promocaoId}` });
            }
        } else {
            res.send({ id: promocaoId, ...promocaoAtualizada });
        }
    });
};

// Deletar uma promoção
exports.deletePromocao = (req, res) => {
    const promocaoId = req.params.id;

    Promocao.delete(promocaoId, (err, result) => {
        if (err) {
            if (err.kind === "not_found") {
                res.status(404).send({ message: `Promoção com id ${promocaoId} não encontrada.` });
            } else {
                res.status(500).send({ message: `Não foi possível deletar a promoção com id ${promocaoId}` });
            }
        } else {
            res.send({ message: "Promoção deletada com sucesso!" });
        }
    });
};
