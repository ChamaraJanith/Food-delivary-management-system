const express = require('express');
const router = express.Router();
const {
    getCart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getCart);
router.post('/add', addToCart);
router.put('/update', updateQuantity);
router.delete('/remove/:id', removeItem);
router.delete('/clear', clearCart);

module.exports = router;
