const express = require("express");
const router = express.Router();
const {
  getFarmerProducts,
  addProduct,
} = require("../controllers/farmerProductsController");

router.get("/", getFarmerProducts);
router.post("/", addProduct);

module.exports = router;
