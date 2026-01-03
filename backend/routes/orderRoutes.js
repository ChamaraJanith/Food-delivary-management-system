const express = require('express');
const router = express.Router();
const {
    createOrder,
    getAllOrders,
    getMyOrders,
    updateOrderStatus,
    getAnalytics
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', createOrder);
router.get('/my-orders', getMyOrders);
router.get('/admin', getAllOrders); // In real app, add admin middleware
router.get('/analytics', getAnalytics);
router.put('/:id/status', updateOrderStatus);

module.exports = router;
