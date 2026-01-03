import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, ProgressBar, Form, InputGroup } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaBox, FaClock, FaCheck, FaTimes, FaUtensils, FaTruck,
    FaChartLine, FaDollarSign, FaShoppingCart, FaArrowUp, FaArrowDown,
    FaBell, FaCalendarAlt, FaSearch, FaUserCircle, FaCog, FaHistory,
    FaLayerGroup, FaPlus, FaSignOutAlt, FaRocket
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import {
    LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState({
        totalRevenue: 0,
        totalOrders: 0,
        activeOrders: 0,
        completedToday: 0
    });
    const [products, setProducts] = useState([]);
    const [analytics, setAnalytics] = useState({ revenueTimeline: [], statusDistribution: [] });

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 30000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (!localStorage.getItem('token')) {
            navigate('/login', { state: { from: { pathname: '/admin' } } });
            return;
        }
        if (activeTab === 'menu') fetchProducts();
        if (activeTab === 'analytics') fetchAnalytics();
    }, [activeTab]);

    const handleAuthError = (status) => {
        if (status === 401 || status === 403) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            toast.error('Session expired or unauthorized. Please login.');
            navigate('/login');
            return true;
        }
        return false;
    };

    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:5005/api/products');
            const result = await response.json();
            if (result.success) setProducts(result.data);
        } catch (error) {
            console.error('Failed to load products:', error);
        }
    };

    const fetchAnalytics = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5005/api/orders/analytics', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (handleAuthError(response.status)) return;
            const result = await response.json();
            if (result.success) setAnalytics(result.data);
        } catch (error) {
            console.error('Failed to load analytics:', error);
        }
    };

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5005/api/orders/admin', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (handleAuthError(response.status)) return;
            const result = await response.json();
            if (result.success) {
                setOrders(result.data);
                calculateStats(result.data);
            }
        } catch (error) {
            console.error('Failed to load orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const calculateStats = (ordersData) => {
        const totalRevenue = ordersData.reduce((sum, order) => sum + (order.total || 0), 0);
        const activeOrders = ordersData.filter(o => o.orderStatus === 'pending' || o.orderStatus === 'processing').length;
        const today = new Date().toDateString();
        const completedToday = ordersData.filter(o =>
            o.orderStatus === 'delivered' && new Date(o.createdAt).toDateString() === today
        ).length;

        setStats({
            totalRevenue,
            totalOrders: ordersData.length,
            activeOrders,
            completedToday
        });
    };

    const updateProductDetails = async (id, updates) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5005/api/products/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(updates)
            });
            const result = await response.json();
            if (result.success) {
                toast.success('Product updated successfully!');
                fetchProducts();
            }
        } catch (error) {
            console.error('Failed to update product:', error);
            toast.error('Failed to update product');
        }
    };

    const deleteProduct = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5005/api/products/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const result = await response.json();
            if (result.success) {
                toast.success('Product deleted');
                fetchProducts();
            }
        } catch (error) {
            console.error('Failed to delete product:', error);
            toast.error('Failed to delete product');
        }
    };

    const [showAddModal, setShowAddModal] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        category: 'Burger',
        description: '',
        image: '',
        isAvailable: true
    });

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5005/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(newProduct)
            });
            const result = await response.json();
            if (result.success) {
                toast.success('Product added to menu!');
                setShowAddModal(false);
                setNewProduct({ name: '', price: '', category: 'Burger', description: '', image: '', isAvailable: true });
                fetchProducts();
            }
        } catch (error) {
            console.error('Failed to add product:', error);
            toast.error('Failed to add product');
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5005/api/orders/${orderId}/status`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: newStatus })
            });
            const result = await response.json();
            if (result.success) {
                toast.success(`Order #${orderId.slice(-6)} update to ${newStatus}`);
                const updatedOrders = orders.map(o => o._id === orderId ? { ...o, orderStatus: newStatus } : o);
                setOrders(updatedOrders);
                calculateStats(updatedOrders);
            }
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const statusData = [
        { name: 'Pending', value: orders.filter(o => o.orderStatus === 'pending').length, color: '#FFC107' },
        { name: 'Processing', value: orders.filter(o => o.orderStatus === 'processing').length, color: '#2196F3' },
        { name: 'Delivered', value: orders.filter(o => o.orderStatus === 'delivered').length, color: '#4CAF50' },
        { name: 'Cancelled', value: orders.filter(o => o.orderStatus === 'cancelled').length, color: '#F44336' }
    ];

    const revenueData = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));
        const dateStr = date.toISOString().split('T')[0];
        const dayOrders = orders.filter(o => o.createdAt.split('T')[0] === dateStr);
        return {
            date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            revenue: dayOrders.reduce((sum, o) => sum + (o.total || 0), 0)
        };
    });

    const filteredOrders = orders.filter(order => {
        const matchesStatus = filter === 'all' || order.orderStatus === filter;
        const matchesSearch = order._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (order.user?.firstName + " " + order.user?.lastName).toLowerCase().includes(searchQuery.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const getStatusBadge = (status) => {
        const variants = {
            pending: 'warning',
            processing: 'info',
            delivered: 'success',
            cancelled: 'danger'
        };
        return variants[status] || 'secondary';
    };

    if (loading) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ background: '#050508' }}>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="text-warning display-1"
                >
                    <FaRocket size={50} />
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-vh-100" style={{ background: '#050508', color: '#fff', position: 'relative' }}>
            <div className="d-flex">
                {/* Fixed Sidebar */}
                <motion.div
                    initial={{ x: -250 }}
                    animate={{ x: 0 }}
                    className="sidebar-glass position-fixed h-100 d-none d-lg-flex flex-column p-4"
                    style={{
                        width: '260px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        backdropFilter: 'blur(20px)',
                        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
                        zIndex: 1100,
                        top: 0,
                        left: 0
                    }}
                >
                    <div className="navbar-brand d-flex align-items-center gap-3 mb-5 px-2">
                        <div className="bg-warning rounded-circle p-2 shadow-lg">
                            <FaUtensils className="text-dark" size={20} />
                        </div>
                        <span className="fw-black fs-4 tracking-tighter">FOOD<span className="text-warning">EX</span></span>
                    </div>

                    <div className="flex-grow-1">
                        {[
                            { id: 'overview', icon: FaLayerGroup, label: 'Dashboard' },
                            { id: 'orders', icon: FaShoppingCart, label: 'Order List' },
                            { id: 'menu', icon: FaUtensils, label: 'Menu Mgmt' },
                            { id: 'analytics', icon: FaChartLine, label: 'Analytics' },
                            { id: 'history', icon: FaHistory, label: 'History' },
                        ].map((item) => (
                            <motion.div
                                key={item.id}
                                whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                                className={`d-flex align-items-center gap-3 p-3 rounded-pill mb-2 cursor-pointer transition-all ${activeTab === item.id ? 'bg-warning text-dark fw-bold shadow-glow' : 'text-white-75 hover-text-white'}`}
                                onClick={() => setActiveTab(item.id)}
                                style={{ cursor: 'pointer' }}
                            >
                                <item.icon size={18} />
                                <span className="fw-600">{item.label}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="pt-4 mt-auto border-top border-white-10">
                        <div className="d-flex align-items-center gap-3 p-3 text-danger cursor-pointer hover-opacity-75" onClick={() => navigate('/')}>
                            <FaSignOutAlt />
                            <span>Logout Admin</span>
                        </div>
                    </div>
                </motion.div>

                {/* Main Content Area */}
                <div className="flex-grow-1 p-4 p-md-5 admin-main-content">
                    <Container fluid className="px-0">
                        {/* Top Command Bar */}
                        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4 mb-5 pb-4 border-bottom border-white-10" style={{ position: 'relative', zIndex: 20 }}>
                            <div>
                                <h1 className="fw-black mb-1 display-5 text-white" style={{ textShadow: '0 4px 20px rgba(255,255,255,0.1)' }}>Command <span className="text-warning">Center</span></h1>
                                <p className="text-white-50 mb-0">System status: <Badge bg="success" className="ms-2">Operational</Badge></p>
                            </div>
                            <div className="d-flex gap-3 align-items-center">
                                <InputGroup className="bg-white-5 rounded-pill overflow-hidden border-0 shadow-sm" style={{ width: '300px', backdropFilter: 'blur(10px)' }}>
                                    <InputGroup.Text className="bg-transparent border-0 text-white-50 ps-3">
                                        <FaSearch />
                                    </InputGroup.Text>
                                    <Form.Control
                                        placeholder="Scan orders or customers..."
                                        className="bg-transparent border-0 text-white py-2"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        style={{ boxShadow: 'none' }}
                                    />
                                </InputGroup>
                                <motion.div whileHover={{ scale: 1.1 }} className="bg-white-5 p-3 rounded-circle cursor-pointer position-relative shadow-sm" style={{ backdropFilter: 'blur(10px)' }}>
                                    <FaBell />
                                    <span className="position-absolute top-2 end-2 p-1 bg-warning rounded-circle" style={{ border: '2px solid #050508' }}></span>
                                </motion.div>
                                <div className="d-flex align-items-center gap-3 ms-2 ps-3 border-start border-white-10">
                                    <div className="text-end d-none d-sm-block">
                                        <p className="small fw-bold mb-0 text-white">Admin Root</p>
                                        <p className="smallest text-white-50 mb-0">System Owner</p>
                                    </div>
                                    <FaUserCircle size={40} className="text-white-50" />
                                </div>
                            </div>
                        </div>

                        {/* Conditional View Rendering */}
                        <AnimatePresence mode="popLayout">
                            {activeTab === 'overview' && (
                                <motion.div
                                    key="overview"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {/* Quick Metrics Grid */}
                                    <Row className="g-4 mb-5">
                                        {[
                                            { title: 'Net Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: FaDollarSign, color: '#f59e0b' },
                                            { title: 'Total Sales', value: stats.totalOrders, icon: FaShoppingCart, color: '#3b82f6' },
                                            { title: 'Avg Order', value: `$${(stats.totalRevenue / (stats.totalOrders || 1)).toFixed(2)}`, icon: FaChartLine, color: '#10b981' },
                                            { title: 'Active Live', value: stats.activeOrders, icon: FaTruck, color: '#8b5cf6' }
                                        ].map((stat, idx) => (
                                            <Col xl={3} md={6} key={idx}>
                                                <Card className="border-0 overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)' }}>
                                                    <Card.Body className="p-4">
                                                        <div className="d-flex justify-content-between mb-4">
                                                            <div className="p-3 rounded-4" style={{ background: `${stat.color}25`, color: stat.color, border: `1px solid ${stat.color}40` }}>
                                                                <stat.icon size={24} />
                                                            </div>
                                                            <div className="text-end">
                                                                <span className="text-success small fw-bold" style={{ textShadow: '0 0 10px rgba(76, 175, 80, 0.3)' }}><FaArrowUp className="me-1" /> +12%</span>
                                                                <p className="smallest text-white-50 mb-0 fw-500">growth</p>
                                                            </div>
                                                        </div>
                                                        <h3 className="fw-black mb-1 display-6 text-white" style={{ textShadow: '0 2px 10px rgba(255,255,255,0.1)' }}>{stat.value}</h3>
                                                        <p className="text-white-75 mb-0 small text-uppercase tracking-widest fw-bold">{stat.title}</p>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                        ))}
                                    </Row>

                                    {/* Charts Area */}
                                    <Row className="g-4 mb-5">
                                        <Col lg={8}>
                                            <Card className="border-0" style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)' }}>
                                                <Card.Body className="p-4">
                                                    <h5 className="fw-bold mb-5 text-white shadow-sm">Revenue Velocity Tracker</h5>
                                                    <ResponsiveContainer width="100%" height={350}>
                                                        <AreaChart data={revenueData}>
                                                            <defs>
                                                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                                                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                                                </linearGradient>
                                                            </defs>
                                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                                            <XAxis dataKey="date" stroke="rgba(255,255,255,0.6)" fontSize={12} tickLine={false} axisLine={false} />
                                                            <YAxis stroke="rgba(255,255,255,0.6)" fontSize={12} tickLine={false} axisLine={false} />
                                                            <Tooltip
                                                                contentStyle={{ background: '#0a0a0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '15px' }}
                                                                itemStyle={{ color: '#f59e0b' }}
                                                            />
                                                            <Area type="monotone" dataKey="revenue" stroke="#f59e0b" fillOpacity={1} fill="url(#colorRev)" strokeWidth={4} />
                                                        </AreaChart>
                                                    </ResponsiveContainer>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                        <Col lg={4}>
                                            <Card className="border-0 h-100" style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)' }}>
                                                <Card.Body className="p-4">
                                                    <h5 className="fw-bold mb-5 text-white shadow-sm">Order Distributions</h5>
                                                    <ResponsiveContainer width="100%" height={250}>
                                                        <PieChart>
                                                            <Pie data={statusData} innerRadius={60} outerRadius={90} paddingAngle={8} dataKey="value">
                                                                {statusData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                                            </Pie>
                                                            <Tooltip contentStyle={{ background: '#0a0a0f', border: 'none', borderRadius: '15px' }} />
                                                        </PieChart>
                                                    </ResponsiveContainer>
                                                    <div className="mt-5">
                                                        {statusData.map((s, i) => (
                                                            <div key={i} className="d-flex align-items-center justify-content-between mb-3 bg-white-5 p-2 px-3 rounded-pill">
                                                                <div className="d-flex align-items-center gap-3">
                                                                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: s.color, boxShadow: `0 0 10px ${s.color}` }}></div>
                                                                    <span className="small text-white-75 fw-500">{s.name}</span>
                                                                </div>
                                                                <span className="fw-bold small text-white">{s.value}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    </Row>

                                    {/* Recent Activity Mini View */}
                                    <div className="mt-5">
                                        <div className="d-flex justify-content-between align-items-center mb-5">
                                            <h2 className="fw-black mb-0 text-white">Live Transactions</h2>
                                            <Button variant="outline-warning" className="rounded-pill px-4 fw-bold" onClick={() => setActiveTab('orders')}>Master Ledger</Button>
                                        </div>
                                        <Row className="g-4">
                                            {filteredOrders.slice(0, 3).map((order) => (
                                                <Col xl={4} key={order._id}>
                                                    <Card className="border-0 shadow-lg overflow-hidden h-100" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '25px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                                        <Card.Body className="p-4">
                                                            <div className="d-flex justify-content-between mb-3">
                                                                <span className="text-warning fw-bold small">#{order._id.slice(-6).toUpperCase()}</span>
                                                                <Badge bg="" style={{ background: `${getStatusBadge(order.orderStatus)}25`, color: getStatusBadge(order.orderStatus) }}>{order.orderStatus.toUpperCase()}</Badge>
                                                            </div>
                                                            <h5 className="text-white mb-1 fw-bold">{order.user?.firstName} {order.user?.lastName}</h5>
                                                            <p className="small text-white-50 mb-3">{order.items?.length} items • ${order.total?.toFixed(2)}</p>
                                                            <div className="d-flex gap-2">
                                                                <Button size="sm" variant="info" className="flex-fill rounded-pill text-white fw-bold" onClick={() => updateStatus(order._id, 'processing')}>PROCESS</Button>
                                                                <Button size="sm" variant="success" className="flex-fill rounded-pill fw-bold" onClick={() => updateStatus(order._id, 'delivered')}>DELIVER</Button>
                                                            </div>
                                                        </Card.Body>
                                                    </Card>
                                                </Col>
                                            ))}
                                        </Row>
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === 'orders' && (
                                <motion.div
                                    key="orders"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    <div className="bg-white-5 p-4 rounded-5 border border-white-10" style={{ backdropFilter: 'blur(15px)' }}>
                                        <div className="d-flex justify-content-between align-items-center mb-5">
                                            <h3 className="fw-black text-white mb-0">Master Order Ledger</h3>
                                            <div className="d-flex gap-3 p-1 bg-white-10 rounded-pill border border-white-10">
                                                {['all', 'pending', 'processing', 'delivered'].map((st) => (
                                                    <Button
                                                        key={st}
                                                        size="sm"
                                                        variant={filter === st ? 'warning' : 'transparent'}
                                                        className={`rounded-pill px-4 text-capitalize fw-bold ${filter === st ? 'text-dark shadow-glow' : 'text-white-75 hover-text-white'}`}
                                                        onClick={() => setFilter(st)}
                                                    >
                                                        {st}
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="table-responsive">
                                            <table className="table table-dark table-hover mb-0 custom-table">
                                                <thead>
                                                    <tr className="text-white-50">
                                                        <th className="border-0 px-4">Order ID</th>
                                                        <th className="border-0">Customer</th>
                                                        <th className="border-0">Timestamp</th>
                                                        <th className="border-0">Amount</th>
                                                        <th className="border-0">Payment</th>
                                                        <th className="border-0">Status</th>
                                                        <th className="border-0 text-end px-4">Intervene</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredOrders.length > 0 ? (
                                                        filteredOrders.map((order) => (
                                                            <tr key={order._id} className="align-middle border-bottom border-white-5">
                                                                <td className="px-4"><span className="text-warning fw-bold">#{order._id.slice(-8).toUpperCase()}</span></td>
                                                                <td><div className="fw-600 text-white">{order.user?.firstName} {order.user?.lastName}</div><div className="smallest text-white-50">Verified Customer</div></td>
                                                                <td><div className="text-white-75">{new Date(order.createdAt).toLocaleDateString()}</div><div className="smallest text-white-50">{new Date(order.createdAt).toLocaleTimeString()}</div></td>
                                                                <td className="fw-black text-white">${order.total?.toFixed(2)}</td>
                                                                <td><Badge bg="success" className="rounded-pill shadow-success">Paid via Stripe</Badge></td>
                                                                <td><Badge bg="" style={{ background: `${getStatusBadge(order.orderStatus)}25`, color: getStatusBadge(order.orderStatus), border: `1px solid ${getStatusBadge(order.orderStatus)}40` }} className="rounded-pill">{order.orderStatus.toUpperCase()}</Badge></td>
                                                                <td className="text-end px-4">
                                                                    <div className="d-flex gap-2 justify-content-end">
                                                                        <Button size="sm" variant="outline-info" className="rounded-circle border-0 bg-white-5" onClick={() => updateStatus(order._id, 'processing')}><FaTruck /></Button>
                                                                        <Button size="sm" variant="outline-success" className="rounded-circle border-0 bg-white-5" onClick={() => updateStatus(order._id, 'delivered')}><FaCheck /></Button>
                                                                        <Button size="sm" variant="outline-danger" className="rounded-circle border-0 bg-white-5" onClick={() => updateStatus(order._id, 'cancelled')}><FaTimes /></Button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="7" className="text-center py-5">
                                                                <div className="text-white-50 py-4 opacity-50">
                                                                    <FaBox size={40} className="mb-3 d-block mx-auto" />
                                                                    No orders found matching the criteria
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === 'menu' && (
                                <motion.div
                                    key="menu"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <div className="d-flex justify-content-between align-items-center mb-5">
                                        <h3 className="fw-black text-white mb-0">Kitchen <span className="text-warning">Inventory</span></h3>
                                        <Button variant="warning" className="rounded-pill fw-bold px-4 shadow-glow" onClick={() => setShowAddModal(true)}><FaPlus className="me-2" /> NEW PRODUCT</Button>
                                    </div>
                                    <Row className="g-4">
                                        {products.length > 0 ? products.map((item, idx) => (
                                            <Col key={idx} md={6} xl={4}>
                                                <Card className="border-0 overflow-hidden bg-white-5 rounded-5 transition-all" style={{ backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                                    <div className="position-relative" style={{ height: '200px', background: `url(${item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'}) center/cover` }}>
                                                        <div className="position-absolute bottom-0 start-0 p-4 w-100" style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.9) 0%, transparent 100%)' }}>
                                                            <h5 className="text-white fw-bold mb-0">{item.name}</h5>
                                                            <div className="d-flex align-items-center gap-2 mt-1">
                                                                <span className="text-warning smallest fw-bold uppercase">{item.category}</span>
                                                                <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }}></div>
                                                                <span className="text-white-50 smallest uppercase">{item.isAvailable ? 'Active' : 'Hidden'}</span>
                                                            </div>
                                                        </div>
                                                        <Button
                                                            variant="danger"
                                                            className="position-absolute top-3 end-3 rounded-circle p-2 shadow-sm border-0 bg-opacity-75"
                                                            style={{ width: 35, height: 35, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                            onClick={() => deleteProduct(item._id)}
                                                        >
                                                            <FaTimes size={12} />
                                                        </Button>
                                                    </div>
                                                    <Card.Body className="p-4">
                                                        <div className="d-flex justify-content-between align-items-center mb-4">
                                                            <div className="d-flex align-items-center gap-2">
                                                                <span className="text-white-50">$</span>
                                                                <Form.Control
                                                                    type="number"
                                                                    step="0.01"
                                                                    className="bg-transparent border-0 text-white p-0 fw-black fs-4 shadow-none focus-border-0 w-24"
                                                                    defaultValue={item.price}
                                                                    onBlur={(e) => updateProductDetails(item._id, { price: parseFloat(e.target.value) })}
                                                                />
                                                            </div>
                                                            <Form.Check
                                                                type="switch"
                                                                id={`stock-${item._id}`}
                                                                checked={item.isAvailable}
                                                                onChange={(e) => updateProductDetails(item._id, { isAvailable: e.target.checked })}
                                                                className="custom-switch"
                                                            />
                                                        </div>
                                                        <div className="d-flex gap-2">
                                                            <Button size="sm" variant="outline-light" className="flex-fill rounded-pill border-white-10 opacity-75 hover-opacity-100 smallest fw-bold pt-2 pb-2">VIEW ANALYTICS</Button>
                                                            <Button size="sm" variant="warning" className="flex-fill rounded-pill fw-bold smallest pt-2 pb-2">EDIT DETAILS</Button>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                        )) : (
                                            <Col xs={12} className="text-center py-5">
                                                <div className="text-white-50 opacity-50">
                                                    <FaUtensils size={40} className="mb-3 d-block mx-auto" />
                                                    No products found in inventory.
                                                </div>
                                            </Col>
                                        )}
                                    </Row>
                                </motion.div>
                            )}

                            {activeTab === 'analytics' && (
                                <motion.div
                                    key="analytics"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <h3 className="fw-black text-white mb-5">Business <span className="text-warning">Intelligence</span></h3>
                                    <Row className="g-4 mb-5">
                                        <Col lg={12}>
                                            <Card className="border-0 bg-white-5 p-5 rounded-5 border border-white-10">
                                                <h5 className="text-white fw-bold mb-5">Conversion Velocity Snapshot</h5>
                                                <ResponsiveContainer width="100%" height={300}>
                                                    <BarChart data={analytics.revenueTimeline}>
                                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                                        <XAxis dataKey="_id" stroke="rgba(255,255,255,0.6)" fontSize={12} />
                                                        <YAxis stroke="rgba(255,255,255,0.6)" fontSize={12} />
                                                        <Tooltip contentStyle={{ background: '#0a0a0f', border: 'none' }} />
                                                        <Bar dataKey="revenue" fill="#f59e0b" radius={[10, 10, 0, 0]} />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </Card>
                                        </Col>
                                    </Row>
                                </motion.div>
                            )}

                            {activeTab === 'history' && (
                                <motion.div
                                    key="history"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                >
                                    <h3 className="fw-black text-white mb-5">System <span className="text-warning">Activity Log</span></h3>
                                    <div className="space-y-4">
                                        {[
                                            { action: 'Status Update', user: 'Admin', time: '2 mins ago', detail: 'Order #3921 marked as Delivered', color: '#10b981' },
                                            { action: 'Menu Update', user: 'Admin', time: '15 mins ago', detail: 'Signature Burger price adjusted to $14.50', color: '#f59e0b' },
                                            { action: 'Stock Alert', user: 'System', time: '1 hour ago', detail: 'Craft Cola inventory running low (2 units)', color: '#ef4444' },
                                            { action: 'New User', user: 'System', time: '2 hours ago', detail: 'New customer account created: Kasun M.', color: '#3b82f6' },
                                        ].map((log, i) => (
                                            <div key={i} className="bg-white-5 p-4 rounded-4 mb-3 border-start border-4 transition-all hover-bg-white-10" style={{ borderLeftColor: log.color }}>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <h6 className="text-white fw-bold mb-1">{log.action} <Badge bg="transparent" className="text-white-50 border border-white-10 ms-2">{log.user}</Badge></h6>
                                                        <p className="small text-white-75 mb-0">{log.detail}</p>
                                                    </div>
                                                    <span className="smallest text-white-50 fw-bold">{log.time}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </Container>
                </div>
            </div>

            {/* Global Custom Styles */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
                
                body {
                    font-family: 'Space+Grotesk', sans-serif !important;
                }
                .fw-black { font-weight: 800; }
                .fw-900 { font-weight: 900; }
                .tracking-tighter { letter-spacing: -2px; }
                .tracking-widest { letter-spacing: 2px; }
                .smallest { font-size: 0.65rem; }
                .bg-white-5 { background: rgba(255, 255, 255, 0.05); }
                .bg-white-10 { background: rgba(255, 255, 255, 0.1); }
                .border-white-5 { border-color: rgba(255, 255, 255, 0.05) !important; }
                .border-white-10 { border-color: rgba(255, 255, 255, 0.1) !important; }
                .text-white-20 { color: rgba(255, 255, 255, 0.2); }
                .text-white-75 { color: rgba(255, 255, 255, 0.75); }
                .text-white-50 { color: rgba(255, 255, 255, 0.5); }
                .fw-500 { font-weight: 500; }
                .fw-600 { font-weight: 600; }
                .cursor-pointer { cursor: pointer; }
                .hover-text-white:hover { color: #fff !important; }
                .placeholder-white-50::placeholder { color: rgba(255,255,255,0.4); }
                
                .shadow-glow { box-shadow: 0 0 20px rgba(245, 158, 11, 0.3) !important; }
                .shadow-success { box-shadow: 0 0 15px rgba(34, 197, 94, 0.2); }
                .shadow-success-text { text-shadow: 0 0 10px rgba(34, 197, 94, 0.3); }
                .hover-bg-white-10:hover { background: rgba(255, 255, 255, 0.1) !important; }
                .transition-all { transition: all 0.3s ease !important; }

                .custom-switch .form-check-input {
                    background-color: rgba(255,255,255,0.1);
                    border-color: rgba(255,255,255,0.2);
                    width: 3em;
                    height: 1.5em;
                }
                .custom-switch .form-check-input:checked {
                    background-color: #f59e0b;
                    border-color: #f59e0b;
                }
                .focus-border-warning:focus {
                    border-color: #f59e0b !important;
                }
                
                .w-24 { width: 6rem; }

                /* Sidebar specific */
                .sidebar-glass {
                    border-radius: 0 30px 30px 0;
                    box-shadow: 20px 0 50px rgba(0,0,0,0.5);
                    z-index: 1100 !important;
                }

                .admin-main-content {
                    margin-left: 260px;
                    min-height: 100vh;
                    position: relative;
                    z-index: 10;
                    background: transparent;
                }

                @media (max-width: 991.98px) {
                    .admin-main-content {
                        margin-left: 0 !important;
                    }
                    .sidebar-glass {
                        display: none !important;
                    }
                }

                /* Scrollbar */
                ::-webkit-scrollbar { width: 5px; }
                ::-webkit-scrollbar-track { background: #050508; }
                ::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
                ::-webkit-scrollbar-thumb:hover { background: #f59e0b; }

                /* Card Glow */
                .card:hover {
                    box-shadow: 0 0 30px rgba(245, 158, 11, 0.1) !important;
                    border-color: rgba(245, 158, 11, 0.3) !important;
                }
            `}} />
            {/* Add Product Modal */}
            <Modal show={showAddModal} onHide={() => setShowAddModal(false)} centered contentClassName="bg-black border-white-10 rounded-5 overflow-hidden">
                <Modal.Header closeButton closeVariant="white" className="border-white-5 p-4">
                    <Modal.Title className="fw-black text-white">ADD <span className="text-warning">NEW CRAVING</span></Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-4">
                    <Form onSubmit={handleAddProduct}>
                        <Form.Group className="mb-4">
                            <Form.Label className="text-white-50 smallest fw-bold uppercase">Product Name</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="e.g., Quantum Burger"
                                className="bg-white-5 border-white-10 text-white rounded-4 py-3 placeholder-white-50 shadow-none focus-border-warning"
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-4">
                                    <Form.Label className="text-white-50 smallest fw-bold uppercase">Price ($)</Form.Label>
                                    <Form.Control
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        className="bg-white-5 border-white-10 text-white rounded-4 py-3 placeholder-white-50 shadow-none focus-border-warning"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-4">
                                    <Form.Label className="text-white-50 smallest fw-bold uppercase">Category</Form.Label>
                                    <Form.Select
                                        className="bg-white-5 border-white-10 text-white rounded-4 py-3 shadow-none focus-border-warning"
                                        value={newProduct.category}
                                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                    >
                                        <option value="Pizza" className="bg-dark">Pizza</option>
                                        <option value="Burger" className="bg-dark">Burger</option>
                                        <option value="Sushi" className="bg-dark">Sushi</option>
                                        <option value="Pasta" className="bg-dark">Pasta</option>
                                        <option value="Salad" className="bg-dark">Salad</option>
                                        <option value="Dessert" className="bg-dark">Dessert</option>
                                        <option value="Drinks" className="bg-dark">Drinks</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-4">
                            <Form.Label className="text-white-50 smallest fw-bold uppercase">Image URL</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="https://..."
                                className="bg-white-5 border-white-10 text-white rounded-4 py-3 placeholder-white-50 shadow-none focus-border-warning"
                                value={newProduct.image}
                                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label className="text-white-50 smallest fw-bold uppercase">Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Describe the deliciousness..."
                                className="bg-white-5 border-white-10 text-white rounded-4 py-3 placeholder-white-50 shadow-none focus-border-warning"
                                value={newProduct.description}
                                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Button variant="warning" type="submit" className="w-100 rounded-pill py-3 fw-black shadow-glow mt-2">
                            ACTIVATE ON MENU
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </div >
    );
};

export default AdminDashboard;
