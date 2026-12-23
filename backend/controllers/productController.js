const Product = require("../models/Product");

exports.getProducts = async (req, res) => {
  try {
    const filter = { active: true };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.featured === "true") filter.featured = true;
    if (req.query.search) filter.name = { $regex: req.query.search, $options: "i" };
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) { res.status(500).json({ message: "Could not load products.", error: error.message }); }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, active: true });
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch (error) { res.status(400).json({ message: "Invalid product id." }); }
};

exports.createProduct = async (req, res) => {
  try {
    const payload = req.body;
    if (!payload.name || !payload.category || payload.price == null) return res.status(400).json({ message: "Name, category and price are required." });
    const slug = (payload.slug || payload.name).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString().slice(-5);
    const product = await Product.create({ ...payload, slug });
    res.status(201).json(product);
  } catch (error) { res.status(400).json({ message: "Could not create product.", error: error.message }); }
};
