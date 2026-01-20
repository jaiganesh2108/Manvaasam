const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

const seedProducts = [
  {
    productName: "Organic Tomatoes",
    category: "vegetables",
    quantity: 50,
    unit: "kg",
    pricePerUnit: 30,
    status: "active",
    hubId: "default-hub",
    hubName: "Central Hub",
    quality: "standard",
    harvestDate: new Date("2025-01-10"),
    expiryDate: new Date("2025-01-20"),
  },
  {
    productName: "Fresh Spinach",
    category: "vegetables",
    quantity: 25,
    unit: "kg",
    pricePerUnit: 20,
    status: "active",
    hubId: "default-hub",
    hubName: "Central Hub",
    quality: "premium",
    harvestDate: new Date("2025-01-12"),
    expiryDate: new Date("2025-01-18"),
  },
  {
    productName: "Bananas",
    category: "fruits",
    quantity: 100,
    unit: "kg",
    pricePerUnit: 40,
    status: "active",
    hubId: "default-hub",
    hubName: "Central Hub",
    quality: "standard",
    harvestDate: new Date("2025-01-08"),
    expiryDate: new Date("2025-01-22"),
  },
  {
    productName: "Wheat",
    category: "grains",
    quantity: 200,
    unit: "kg",
    pricePerUnit: 25,
    status: "active",
    hubId: "default-hub",
    hubName: "Central Hub",
    quality: "standard",
  },
  {
    productName: "Mint Leaves",
    category: "herbs",
    quantity: 10,
    unit: "kg",
    pricePerUnit: 15,
    status: "active",
    hubId: "default-hub",
    hubName: "Central Hub",
    quality: "premium",
  },
];

const seedDB = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(seedProducts);
    console.log("Database Seeded Successfully");
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedDB();
