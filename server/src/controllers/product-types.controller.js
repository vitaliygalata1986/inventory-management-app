const productTypesService = require('../services/product-types.service');

const getAllProductTypes = async (req, res, next) => {
  try {
    const productTypes = await productTypesService.getAllProductTypes();

    return res.status(200).json(productTypes);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllProductTypes,
};
