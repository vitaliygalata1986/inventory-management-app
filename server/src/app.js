const path = require('path');
const express = require('express');
const cors = require('cors');

const ordersRoutes = require('./routes/orders.routes');
const productsRoutes = require('./routes/products.routes');
const productTypesRoutes = require('./routes/product-types.routes');

const errorHandler = require('./middleware/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/images', express.static(path.join(__dirname, '../public/images')));

app.use('/api/orders', ordersRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/product-types', productTypesRoutes);

app.use(errorHandler);

module.exports = app;
