const productsService = require('../services/products.service');

const getAllProducts = async (req, res, next) => {
  try {
    const typeId = req.query.typeId ? Number(req.query.typeId) : null;

    const products = await productsService.getAllProducts(typeId);

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
};
