const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Order = require("./models/Order");

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const orders = [
  {
    productName: "Organic Tomatoes",
    quantity: 25,
    unit: "kg",
    buyerName: "Green Valley Restaurant",
    status: "delivered",
  },
  {
    productName: "Fresh Spinach",
    quantity: 15,
    unit: "kg",
    buyerName: "City Hub",
    status: "processing",
  },
  {
    productName: "Organic Carrots",
    quantity: 20,
    unit: "kg",
    buyerName: "Fresh Market",
    status: "new",
  },
  {
    productName: "Organic Apple",
    quantity: 20,
    unit: "kg",
    buyerName: "jg Market",
    status: "new",
  },
];

const seed = async () => {
  await Order.deleteMany();
  await Order.insertMany(orders);
  console.log("Orders seeded");
  process.exit();
};

seed();
