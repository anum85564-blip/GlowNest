const Order = require("../models/Order");
const Product = require("../models/Product");

exports.createOrder = async (req, res) => {
  try {
    const { customer, items, paymentMethod } = req.body;
    if (!customer?.name || !customer?.email || !customer?.phone || !customer?.address || !customer?.city) {
      return res.status(400).json({ message: "Please complete all delivery details." });
    }
    if (!Array.isArray(items) || !items.length) return res.status(400).json({ message: "Your cart is empty." });
    const orderItems = [];
    let total = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Math.max(1, Number(item.quantity) || 1);
      if (!product || product.stock < quantity) return res.status(400).json({ message: `Not enough stock for ${item.name || "a product"}.` });
      const price = product.salePrice ?? product.price;
      orderItems.push({ product: product._id, name: product.name, image: product.image, price, quantity });
      total += price * quantity;
      product.stock -= quantity;
      await product.save();
    }
    const order = await Order.create({ user: req.user?._id, customer, items: orderItems, total, paymentMethod: paymentMethod || "Cash on Delivery" });
    res.status(201).json({ message: "Order placed successfully.", order });
  } catch (error) { res.status(500).json({ message: "Could not place order.", error: error.message }); }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(100);
    res.json(orders);
  } catch (error) { res.status(500).json({ message: "Could not load orders." }); }
};
