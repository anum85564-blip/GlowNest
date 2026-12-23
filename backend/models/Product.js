const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true, enum: ["Skin Care", "Hair Care", "Body Care", "Makeup", "Fragrances", "Accessories", "Sun Care"] },
  description: { type: String, default: "" },
  price: { type: Number, required: true, min: 0 },
  salePrice: { type: Number, min: 0 },
  image: { type: String, default: "" },
  ingredients: { type: String, default: "" },
  howToUse: { type: String, default: "" },
  stock: { type: Number, default: 20, min: 0 },
  featured: { type: Boolean, default: false },
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
