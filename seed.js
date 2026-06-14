import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const seedProducts = async () => {
  try {
    await connectDB();

    console.log(
      "Deleting existing products..."
    );

    const deleted =
      await Product.deleteMany();

    console.log(
      `Deleted ${deleted.deletedCount} products`
    );

    const products = [
  {
    name: "MacBook Pro",
    price: 150000,
    image:
      "http://localhost:5000/images/macbook.jpg",
    category: "Laptop",
    rating: 4.8,
  },

  {
    name: "iPhone 16",
    price: 80000,
    image:
      "http://localhost:5000/images/iphone.jpg",
    category: "Smartphone",
    rating: 4.7,
  },

  {
    name: "Samsung S25",
    price: 70000,
    image:
      "http://localhost:5000/images/samsung.jpg",
    category: "Smartphone",
    rating: 4.6,
  },
];

    console.log(
      "Inserting products..."
    );

    const inserted =
      await Product.insertMany(
        products
      );

    console.log(
      `${inserted.length} products inserted`
    );

    console.log(
      "Database name:",
      mongoose.connection.name
    );

    console.log(
      "✅ Products Seeded Successfully"
    );

    process.exit(0);
  } catch (error) {
    console.error(
      "Seeding Error:"
    );

    console.error(error);

    process.exit(1);
  }
};

seedProducts();