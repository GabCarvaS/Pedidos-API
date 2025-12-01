'use strict';

const express = require('express');
const orderRouter = express.Router();

orderRouter.get('/', (req, res) => {
    res.status(200).send({
        title: 'Node Store API',
        message: 'Welcome',
        version: '0.0.1'
    });
});

module.exports = orderRouter;