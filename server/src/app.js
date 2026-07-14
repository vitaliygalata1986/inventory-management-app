const express = require('express');
const cors = require('cors');

const ordersRoutes = require('./routes/orders.routes');
const productsRoutes = require('./routes/products.routes');
const productTypesRoutes = require('./routes/product-types.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Inventory API is running',
  });
});

app.use('/api/orders', ordersRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/product-types', productTypesRoutes);

module.exports = app;
