const productsService = require('../services/products.service');

const getAllProducts = async (req, res, next) => {
  try {
    const rawTypeId = req.query.typeId;

    let typeId = null;

    if (rawTypeId !== undefined) {
      typeId = Number(rawTypeId);

      if (!Number.isInteger(typeId) || typeId <= 0) {
        return res.status(400).json({
          message: 'typeId must be a positive integer',
        });
      }
    }

    const products = await productsService.getAllProducts(typeId);

    return res.status(200).json(products);
  } catch (error) {
    return next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'Invalid product id',
      });
    }

    const deleted = await productsService.deleteProduct(id);

    if (!deleted) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllProducts,
  deleteProduct,
};
