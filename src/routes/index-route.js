'use strict';

const express = require('express');
const orderRouter = express.Router();

const { selectCustomers } = require('../db');

orderRouter.get('/', (req, res) => {
    res.status(200).send({
        title: 'Node Store API',
        message: 'Welcome',
        version: '0.0.1'
    });
});

// // Rota de Teste de Conexão com o Banco de Dados (ex: GET /test-db)
// orderRouter.get('/test-db', async (req, res) => {
//     try {
//         const customers = await selectCustomers();
        
//         // Se a consulta for bem-sucedida, retorna as linhas
//         res.status(200).send({
//             message: '✅ Conexão MySQL bem-sucedida!',
//             total_customers: customers.length,
//             data_sample: customers.length > 0 ? customers[0] : 'Nenhum cliente encontrado.'
//         });
//     } catch (error) {
//         console.error("Erro ao testar DB:", error);
        
//         // Se falhar (ex: erro de conexão, tabela inexistente)
//         res.status(500).send({
//             message: '❌ Falha na conexão ou consulta ao banco de dados.',
//             details: error.message,
//             check: 'Verifique a CONNECTION_STRING e se o MySQL está rodando.'
//         });
//     }
// });

module.exports = orderRouter;