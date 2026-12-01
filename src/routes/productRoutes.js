
const express = require("express");
const productController = require("../controllers/productController");
const { requireRole } = require("../middleware/auth");

const router = express.Router();

router.patch(
  "/:id",
  requireRole("owner"),
  productController.updateProduct
);

module.exports = router;
