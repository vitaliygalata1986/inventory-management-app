const express = require('express');

const productTypesController = require('../controllers/product-types.controller');

const router = express.Router();

router.get('/', productTypesController.getAllProductTypes);

module.exports = router;
