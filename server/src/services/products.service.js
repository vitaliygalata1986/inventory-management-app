const productsRepository = require('../repositories/products.repository');

const getAllProducts = async (typeId = null) => {
  const rows = await productsRepository.findAll(typeId);

  const productsMap = new Map();

  rows.forEach((row) => {
    if (!productsMap.has(row.id)) {
      productsMap.set(row.id, {
        id: row.id,
        serialNumber: row.serialNumber,
        title: row.title,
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

        prices: [],

        order: {
          id: row.orderId,
          title: row.orderTitle,
        },

        date: row.createdAt,
      });
    }

    if (row.currencyId !== null) {
      productsMap.get(row.id).prices.push({
        value: row.priceValue,
        symbol: row.currencyCode,
        isDefault: Boolean(row.priceIsDefault),
      });
    }
  });

  return Array.from(productsMap.values());
};

const deleteProduct = async (id) => {
  const affectedRows = await productsRepository.deleteById(id);

  return affectedRows > 0;
};

module.exports = {
  getAllProducts,
  deleteProduct,
};
