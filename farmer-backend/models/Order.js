const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    productName: { type: String, required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true },
    buyerName: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "processing", "delivered"],
      default: "new",
    },
    farmerId: { type: String }, // later bind to auth
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
