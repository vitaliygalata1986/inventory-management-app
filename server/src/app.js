const express = require('express');
const cors = require('cors');

const ordersRoutes = require('./routes/orders.routes');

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

module.exports = app;
