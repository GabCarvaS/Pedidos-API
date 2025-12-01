'use strict';

const express = require('express');
const router = express.Router();
const controller = require('../controllers/product-controller');

router.get('/list', (controller.getList));
router.get('/:id', (controller.getById));
router.post('/', (controller.post));
router.put('/:id', (controller.put));
router.delete('/:id', (controller.delete));

module.exports = router;