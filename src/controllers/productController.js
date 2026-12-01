
const productService = require("../services/productService");

function updateProduct(req, res, next) {
  try {
    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({
        error: "Product ID must be a positive integer",
      });
    }

    const product = productService.updateProduct(
      productId,
      req.body
    );

    return res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  updateProduct,
};
