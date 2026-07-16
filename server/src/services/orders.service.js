const ordersRepository = require('../repositories/orders.repository');

const getAllOrders = async () => {
  const orders = await ordersRepository.findAll();

  return orders.map((order) => ({
    id: order.id,
    title: order.title,
    description: order.description,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    productCount: order.productCount,
    totalUsd: order.totalUsd,
    totalUah: order.totalUah,

    previewProduct: order.previewProductTitle
      ? {
          title: order.previewProductTitle,
          serialNumber: order.previewProductSerialNumber,
          photoUrl: order.previewProductPhoto
            ? `${process.env.SERVER_URL}/images/${order.previewProductPhoto}`
            : null,
          status: {
            id: order.previewProductStatusId,
            name: order.previewProductStatusName,
          },
        }
      : null,
  }));
};

const getOrderById = async (id) => {
  const rows = await ordersRepository.findById(id);

  if (rows.length === 0) {
    return null;
  }

  const order = {
    id: rows[0].id,
    title: rows[0].title,
    description: rows[0].description,
    createdAt: rows[0].createdAt,
    updatedAt: rows[0].updatedAt,
    products: [],
  };

  rows.forEach((row) => {
    if (row.productId !== null) {
      order.products.push({
        id: row.productId,
        serialNumber: row.serialNumber,
        title: row.productTitle,
        photoUrl: row.photo
          ? `${process.env.SERVER_URL}/images/${row.photo}`
          : null,
        specification: row.specification,

        type: {
          id: row.typeId,
          name: row.typeName,
        },

        condition: {
          id: row.conditionId,
          name: row.conditionName,
        },

        status: {
          id: row.statusId,
          name: row.statusName,
        },

        guarantee: {
          start: row.warrantyStart,
          end: row.warrantyEnd,
        },
      });
    }
  });

  return order;
};

const deleteOrder = async (id) => {
  const affectedRows = await ordersRepository.deleteById(id);

  return affectedRows > 0;
};

module.exports = {
  getAllOrders,
  getOrderById,
  deleteOrder,
};
