const ordersService = require('../services/orders.service');

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await ordersService.getAllOrders();

    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllOrders,
};
