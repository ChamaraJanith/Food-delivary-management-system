import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Spinner } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaHistory, FaUtensils, FaCalendarAlt, FaCheck,
    FaTruck, FaClock, FaTimesCircle, FaArrowLeft
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const OrdersPage = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        checkAuthAndFetchOrders();
    }, []);

    const checkAuthAndFetchOrders = async () => {
        const token = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (!token || !storedUser) {
            toast.error('Please login to view your orders');
            navigate('/login');
            return;
        }

        try {
            setUser(JSON.parse(storedUser));
            await fetchOrders();
        } catch (error) {
            console.error('Error loading user:', error);
            navigate('/login');
        }
    };

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:5005/api/orders/my-orders', {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                setOrders(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered': return 'success';
            case 'cancelled': return 'danger';
            case 'pending': return 'warning';
            case 'processing': return 'info';
            default: return 'secondary';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'delivered': return <FaCheck />;
            case 'cancelled': return <FaTimesCircle />;
            case 'pending': return <FaClock />;
            case 'processing': return <FaTruck />;
            default: return <FaClock />;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen d-flex align-items-center justify-content-center">
                <Spinner animation="border" variant="warning" />
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-32 pb-20">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Header */}
                    <div className="d-flex align-items-center gap-4 mb-5">
                        <Button
                            variant="transparent"
                            onClick={() => navigate(-1)}
                            className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-white d-flex align-items-center justify-content-center hover:bg-orange-500/20"
                        >
                            <FaArrowLeft />
                        </Button>
                        <div>
                            <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">
                                My Orders
                            </h1>
                            <p className="text-white-50">Track and manage your food orders</p>
                        </div>
                    </div>

                    {/* Orders List */}
                    {orders.length === 0 ? (
                        <Card className="glass-panel border-0 text-center py-5">
                            <Card.Body>
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", duration: 0.5 }}
                                    className="w-24 h-24 bg-white bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                                >
                                    <FaHistory className="text-white-50 fs-1" />
                                </motion.div>
                                <h4 className="text-white fw-bold mb-2">No Orders Yet</h4>
                                <p className="text-white-50 mb-4 max-w-md mx-auto">
                                    You haven't placed any orders yet. Start exploring our delicious menu!
                                </p>
                                <Button
                                    variant="warning"
                                    className="rounded-pill px-5 py-2 fw-bold text-dark"
                                    onClick={() => navigate('/menu')}
                                >
                                    <FaUtensils className="me-2" /> Browse Menu
                                </Button>
                            </Card.Body>
                        </Card>
                    ) : (
                        <Row className="g-4">
                            <AnimatePresence>
                                {orders.map((order, idx) => (
                                    <Col lg={12} key={order._id}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{ delay: idx * 0.1 }}
                                            whileHover={{ y: -5 }}
                                        >
                                            <Card className="glass-panel border-0 overflow-hidden">
                                                <Card.Body className="p-0">
                                                    <Row className="g-0">
                                                        {/* Order Icon */}
                                                        <Col xs="auto">
                                                            <div
                                                                className="h-100 d-flex align-items-center justify-content-center px-4"
                                                                style={{
                                                                    background: 'linear-gradient(135deg, #ff6b35 0%, #ffa62e 100%)',
                                                                    minWidth: '100px'
                                                                }}
                                                            >
                                                                <FaUtensils className="text-white fs-1" />
                                                            </div>
                                                        </Col>

                                                        {/* Order Details */}
                                                        <Col>
                                                            <div className="p-4">
                                                                <Row className="align-items-center">
                                                                    <Col md={8}>
                                                                        <div className="mb-3">
                                                                            <Badge
                                                                                bg={getStatusColor(order.orderStatus)}
                                                                                className="rounded-pill px-3 py-2 mb-2 text-uppercase fw-bold"
                                                                            >
                                                                                {getStatusIcon(order.orderStatus)}
                                                                                <span className="ms-2">{order.orderStatus?.replace(/_/g, ' ')}</span>
                                                                            </Badge>
                                                                        </div>
                                                                        <h5 className="text-white fw-bold mb-2">
                                                                            {order.items?.length > 0
                                                                                ? `${order.items[0].name}${order.items.length > 1 ? ` +${order.items.length - 1} more` : ''}`
                                                                                : 'Food Order'}
                                                                        </h5>
                                                                        <div className="text-white-50 small">
                                                                            <FaCalendarAlt className="me-2 text-warning" />
                                                                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                                                year: 'numeric',
                                                                                month: 'long',
                                                                                day: 'numeric',
                                                                                hour: '2-digit',
                                                                                minute: '2-digit'
                                                                            })}
                                                                        </div>
                                                                        {order.items && order.items.length > 0 && (
                                                                            <div className="mt-3">
                                                                                <p className="text-white-50 small mb-1">Items:</p>
                                                                                {order.items.map((item, i) => (
                                                                                    <div key={i} className="text-white small">
                                                                                        • {item.name} x{item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                        )}
                                                                    </Col>
                                                                    <Col md={4} className="text-md-end">
                                                                        <h3 className="text-warning fw-black mb-3">
                                                                            ${order.total?.toFixed(2) || '0.00'}
                                                                        </h3>
                                                                        <div className="text-white-50 small mb-2">
                                                                            Subtotal: ${order.subtotal?.toFixed(2) || '0.00'}
                                                                        </div>
                                                                        <div className="text-white-50 small">
                                                                            Delivery: ${order.deliveryFee?.toFixed(2) || '0.00'}
                                                                        </div>
                                                                    </Col>
                                                                </Row>
                                                            </div>
                                                        </Col>
                                                    </Row>
                                                </Card.Body>
                                            </Card>
                                        </motion.div>
                                    </Col>
                                ))}
                            </AnimatePresence>
                        </Row>
                    )}
                </motion.div>
            </Container>
        </div>
    );
};

export default OrdersPage;
