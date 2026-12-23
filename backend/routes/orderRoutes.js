const router = require("express").Router();
const { createOrder, getOrders } = require("../controllers/orderController");
const { protect, adminOnly } = require("../middleware/auth");
router.post("/", createOrder);
router.get("/", protect, adminOnly, getOrders);
module.exports = router;
