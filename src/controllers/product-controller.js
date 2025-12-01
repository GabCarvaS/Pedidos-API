'use strict';

const db = require('../db');

exports.getList = (req, res, next) => {
    res.status(200).send({
        message: 'Lista de pedidos',
        orders: [] 
    });
};

exports.getById = (req, res, next) => {
    const id = req.params.id;
    res.status(200).send({ 
        id: id,
        message: `Pedido ${id} recuperado.`,
        body: req.body
    });
};

exports.post = (req, res, next) => {
    res.status(201).send({ 
        message:  "Pedido criado.",
        body: req.body
    });
};

exports.put = (req, res, next) => {
    const id = req.params.id;
    res.status(200).send({ 
        id: id,
        message: `Pedido ${id} atualizado.`,
        body: req.body
    });
};

exports.delete = (req, res, next) => {
    const id = req.params.id;
    res.status(200).send({ 
        id: id,
        message: `Pedido ${id} excluído.`
    });
};