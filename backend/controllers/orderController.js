const mongoose = require('mongoose');
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// @desc    Create new order (Checkout)
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res) => {
    try {
        console.log('--- Incoming Order Request ---');
        console.log('User:', req.user._id);

        const {
            items,
            subtotal,
            deliveryFee,
            total,
            paymentMethod,
            deliveryAddress
        } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: 'No items in order' });
        }

        const orderData = {
            user: req.user._id,
            items: items.map(item => ({
                foodItem: item._id || item.id,
                name: item.name || 'Unknown Item',
                quantity: item.quantity || 1,
                price: item.price || 0
            })),
            restaurant: undefined, // Optional since we don't have restaurants yet
            deliveryAddress: {
                type: 'home',
                street: deliveryAddress?.street || '123 Tech Lane',
                city: deliveryAddress?.city || 'Cyber City',
                state: 'SL',
                zipCode: '10100',
                country: 'Sri Lanka'
            },
            subtotal: subtotal || 0,
            deliveryFee: deliveryFee || 2.99,
            total: total || (subtotal + 2.99),
            paymentMethod: paymentMethod || 'credit_card',
            paymentStatus: 'completed',
            orderStatus: 'confirmed'
        };

        console.log('Order Data to Save:', JSON.stringify(orderData, null, 2));

        const order = await Order.create(orderData);

        // Clear user cart after successful order
        await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

        res.status(201).json({
            success: true,
            data: order
        });
    } catch (error) {
        console.error('❌ ORDER CREATION ERROR:', error);
        res.status(500).json({
            success: false,
            message: 'Server Error: ' + error.message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders/admin
// @access  Private/Admin
exports.getAllOrders = async (req, res) => {
    try {
        // In a real app, we'd check if req.user.isAdmin
        const orders = await Order.find()
            .populate('user', 'firstName lastName email')
            .sort('-createdAt');

        res.status(200).json({
            success: true,
            data: orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get user orders
// @route   GET /api/orders/my-orders
// @access  Private
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort('-createdAt');

        res.status(200).json({
            success: true,
            data: orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { orderStatus: status },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        res.status(200).json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get admin analytics
// @route   GET /api/orders/analytics
// @access  Private/Admin
exports.getAnalytics = async (req, res) => {
    try {
        const stats = await Order.aggregate([
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    revenue: { $sum: "$total" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } },
            { $limit: 30 }
        ]);

        const statusDistribution = await Order.aggregate([
            {
                $group: {
                    _id: "$orderStatus",
                    value: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: {
                revenueTimeline: stats,
                statusDistribution: statusDistribution.map(s => ({ name: s._id, value: s.value }))
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
