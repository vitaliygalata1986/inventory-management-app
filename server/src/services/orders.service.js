const ordersRepository = require('../repositories/orders.repository');

const getAllOrders = async () => {
  const orders = await ordersRepository.findAll();

  return orders;
};

module.exports = {
  getAllOrders,
};
