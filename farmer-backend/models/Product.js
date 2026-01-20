const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productName: { type: String, required: true },
    category: {
      type: String,
      enum: ["vegetables", "fruits", "grains", "herbs"],
      required: true,
    },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true },
    pricePerUnit: { type: Number, required: true },
    status: { type: String, default: "active" },
    hubId: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
