
const productRepository = require("../repositories/productRepository");
const { ValidationError, NotFoundError } = require("../errors");

function updateProduct(id, updates) {
  if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
    throw new ValidationError("Request body must be an object");
  }

  const allowedFields = ["sellPrice", "minQuantity"];

  const providedFields = Object.keys(updates);

  if (providedFields.length === 0) {
    throw new ValidationError("Provide sellPrice or minQuantity");
  }

  for (const field of providedFields) {
    if (!allowedFields.includes(field)) {
      throw new ValidationError(`Invalid field: ${field}`);
    }

    if (
      !Number.isInteger(updates[field]) ||
      updates[field] < 0
    ) {
      throw new ValidationError(
        `${field} must be a non-negative integer`
      );
    }
  }

  const product = productRepository.updateProduct(id, updates);

  if (!product) {
    throw new NotFoundError("Product not found");
  }

  return product;
}

module.exports = {
  updateProduct,
};
