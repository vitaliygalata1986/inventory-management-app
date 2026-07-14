const ordersService = require('../services/orders.service');

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await ordersService.getAllOrders();

    return res.status(200).json(orders);
  } catch (error) {
    return next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'Order id must be a positive integer',
      });
    }

    const order = await ordersService.getOrderById(id);

    if (!order) {
      return res.status(404).json({
        message: 'Order not found',
      });
    }

    return res.status(200).json(order);
  } catch (error) {
    return next(error);
  }
};

const deleteOrder = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'Order id must be a positive integer',
      });
    }

    const isDeleted = await ordersService.deleteOrder(id);

    if (!isDeleted) {
      return res.status(404).json({
        message: 'Order not found',
      });
    }

    return res.status(200).json({
      message: 'Order deleted successfully',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllOrders,
  getOrderById,
  deleteOrder,
};
