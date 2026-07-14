const productTypesRepository = require('../repositories/product-types.repository');

const getAllProductTypes = async () => {
  return productTypesRepository.findAll();
};

module.exports = {
  getAllProductTypes,
};
