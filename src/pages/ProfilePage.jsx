import React, { useState, useEffect } from 'react';
import {
  Container, Row, Col, Card, Form, Button,
  Tab, Nav, Badge, Alert, Modal, ProgressBar,
  InputGroup, ListGroup, Spinner, Image
} from 'react-bootstrap';
import {
  FaUser, FaEdit, FaSave, FaTimes, FaMapMarkerAlt,
  FaEnvelope, FaPhone, FaBirthdayCake, FaVenusMars,
  FaCrown, FaHistory, FaHeart, FaStar, FaLock,
  FaTrash, FaCheck, FaExclamationTriangle,
  FaTruck, FaBell, FaCalendarAlt, FaUserCheck,
  FaSignOutAlt, FaCog, FaHeadset, FaChartLine,
  FaWallet, FaFire, FaCamera, FaUtensils,
  FaCreditCard, FaCcVisa, FaCcMastercard
} from 'react-icons/fa';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';


const ProfilePage = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showQuickOrderModal, setShowQuickOrderModal] = useState(false);
  const [selectedFavorite, setSelectedFavorite] = useState(null);
  const [processingOrder, setProcessingOrder] = useState(false);
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [paymentCards, setPaymentCards] = useState([]);
  const [newCard, setNewCard] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    isDefault: false
  });

  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop'); // Default Cover

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    birthDate: '',
    gender: '',
    addresses: [],
    newsletter: true,
    specialOffers: true
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [newAddress, setNewAddress] = useState({
    type: 'home',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    isDefault: false
  });
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    favoriteCuisine: 'None',
    memberSince: 'Loading...'
  });
  const [orders, setOrders] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // --- LOGIC: PRESERVED EXACTLY AS ORIGINAL ---
  useEffect(() => {
    checkAuthAndFetchData();
  }, []);

  // Load user-specific payment cards from localStorage
  useEffect(() => {
    if (user && user._id) {
      const savedCards = localStorage.getItem(`paymentCards_${user._id}`);
      if (savedCards) {
        setPaymentCards(JSON.parse(savedCards));
      }
    }
  }, [user]);

  // Save payment cards to localStorage whenever they change
  useEffect(() => {
    if (user && user._id && paymentCards.length >= 0) {
      localStorage.setItem(`paymentCards_${user._id}`, JSON.stringify(paymentCards));
    }
  }, [paymentCards, user]);

  // Sync favorites with User object from backend
  useEffect(() => {
    if (user && user.favoriteProducts) {
      setFavorites(user.favoriteProducts);
    }
  }, [user]);

  const checkAuthAndFetchData = async () => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
      toast.error('Please login to access your profile');
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      setFormData({
        firstName: parsedUser.firstName || '',
        lastName: parsedUser.lastName || '',
        email: parsedUser.email || '',
        phone: parsedUser.phone || '',
        birthDate: parsedUser.birthDate ? new Date(parsedUser.birthDate).toISOString().split('T')[0] : '',
        gender: parsedUser.gender || '',
        addresses: parsedUser.addresses || [],
        newsletter: parsedUser.newsletter !== undefined ? parsedUser.newsletter : true,
        specialOffers: parsedUser.specialOffers !== undefined ? parsedUser.specialOffers : true
      });

      await Promise.all([
        fetchUserDataFromAPI(token),
        fetchUserStats(),
        fetchOrders(),
        fetchFavorites()
      ]);
    } catch (error) {
      console.error('Error initializing profile:', error);
      toast.error('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserDataFromAPI = async (token) => {
    try {
      const response = await axios.get('http://localhost:5005/api/users/me', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const userData = response.data.user;
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));

        setFormData(prev => ({
          ...prev,
          firstName: userData.firstName || prev.firstName,
          lastName: userData.lastName || prev.lastName,
          email: userData.email || prev.email,
          phone: userData.phone || prev.phone,
          birthDate: userData.birthDate ? new Date(userData.birthDate).toISOString().split('T')[0] : prev.birthDate,
          gender: userData.gender || prev.gender,
          addresses: userData.addresses || prev.addresses,
          newsletter: userData.newsletter !== undefined ? userData.newsletter : prev.newsletter,
          specialOffers: userData.specialOffers !== undefined ? userData.specialOffers : prev.specialOffers
        }));
      }
    } catch (error) {
      console.error('Error fetching user from API:', error);
    }
  };

  const fetchUserStats = (orderList = []) => {
    try {
      const totalSpent = orderList.reduce((sum, order) => sum + order.total, 0);
      const cuisines = ['Italian', 'Sri Lankan', 'Chinese', 'Indian', 'Fast Food', 'Beverages'];
      const randomCuisine = cuisines[Math.floor(Math.random() * cuisines.length)];

      setStats({
        totalOrders: orderList.length,
        totalSpent: totalSpent,
        favoriteCuisine: orderList.length > 0 ? randomCuisine : 'None',
        memberSince: user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric'
        }) : '2024'
      });
    } catch (error) {
      console.error('Error calculating stats:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await axios.get('http://localhost:5005/api/orders/my-orders', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const fetchedOrders = response.data.data;
        setOrders(fetchedOrders);
        fetchUserStats(fetchedOrders);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const fetchFavorites = async () => {
    try {
      // Favorites are now loaded from localStorage in useEffect
      // This function is kept for compatibility but doesn't need to do anything
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };

  const toggleFavorite = async (item) => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please login to save favorites');
      return;
    }

    try {
      const response = await axios.put(`http://localhost:5005/api/users/toggle-favorite/${item._id}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        // Re-fetch user data to get updated populated favorites
        await fetchUserDataFromAPI(token);
        toast.success(response.data.message);
      }
    } catch (error) {
      console.error('Toggle favorite error:', error);
      toast.error('Failed to update favorites');
    }
  };

  const isFavorite = (itemId) => {
    return favorites.some(fav => fav._id === itemId);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddressChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewAddress(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');

      if (!token) {
        toast.error('Session expired. Please login again.');
        navigate('/login');
        return;
      }

      const response = await axios.put('http://localhost:5005/api/users/me', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const updatedUser = response.data.user;
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setEditing(false);
        toast.success('Profile updated successfully!');
      }
    } catch (error) {
      console.error('Update error:', error.response?.data || error);
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async () => {
    if (!newAddress.street || !newAddress.city || !newAddress.zipCode) {
      toast.error('Please fill in required address fields');
      return;
    }

    try {
      const updatedAddresses = [...formData.addresses];

      if (newAddress.isDefault) {
        updatedAddresses.forEach(addr => addr.isDefault = false);
      }

      updatedAddresses.push({ ...newAddress, id: Date.now().toString() });

      setFormData(prev => ({
        ...prev,
        addresses: updatedAddresses
      }));

      if (editing) {
        await handleSaveProfile();
      }

      setNewAddress({
        type: 'home',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        isDefault: false
      });

      toast.success('Address added successfully');
    } catch (error) {
      toast.error('Failed to add address');
    }
  };

  const handleRemoveAddress = (index) => {
    const updatedAddresses = formData.addresses.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      addresses: updatedAddresses
    }));
    toast.success('Address removed');
  };

  const handleSetDefaultAddress = (index) => {
    const updatedAddresses = formData.addresses.map((addr, i) => ({
      ...addr,
      isDefault: i === index
    }));

    setFormData(prev => ({
      ...prev,
      addresses: updatedAddresses
    }));

    toast.success('Default address updated');
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }

    try {
      const token = localStorage.getItem('token');

      if (!token) {
        toast.error('Session expired. Please login again.');
        navigate('/login');
        return;
      }

      const response = await axios.put('http://localhost:5005/api/users/me/password', passwordData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        toast.success('Password changed successfully!');
        setShowPasswordModal(false);
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      }
    } catch (error) {
      console.error('Password change error:', error.response?.data || error);
      toast.error(error.response?.data?.message || 'Failed to change password');
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        toast.error('Session expired. Please login again.');
        navigate('/login');
        return;
      }

      const response = await axios.delete('http://localhost:5005/api/users/me', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        toast.success('Account deleted successfully');
        navigate('/');
      }
    } catch (error) {
      console.error('Delete error:', error.response?.data || error);
      toast.error(error.response?.data?.message || 'Failed to delete account');
    }
  };

  const handleUpgradeToPremium = async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        toast.error('Session expired. Please login again.');
        navigate('/login');
        return;
      }

      const response = await axios.put('http://localhost:5005/api/users/me', {
        isPremium: true
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const updatedUser = response.data.user;
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        toast.success('Welcome to Premium! Enjoy exclusive benefits!');
      }
    } catch (error) {
      console.error('Upgrade error:', error.response?.data || error);
      toast.error(error.response?.data?.message || 'Failed to upgrade account');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleAddCard = () => {
    if (!newCard.cardNumber || !newCard.cardHolder || !newCard.expiryDate || !newCard.cvv) {
      toast.error('Please fill all card details');
      return;
    }

    const card = {
      id: Date.now(),
      cardNumber: newCard.cardNumber,
      cardHolder: newCard.cardHolder,
      expiryDate: newCard.expiryDate,
      lastFour: newCard.cardNumber.slice(-4),
      cardType: newCard.cardNumber.startsWith('4') ? 'Visa' : 'Mastercard',
      isDefault: paymentCards.length === 0 || newCard.isDefault
    };

    setPaymentCards([...paymentCards, card]);
    setNewCard({ cardNumber: '', cardHolder: '', expiryDate: '', cvv: '', isDefault: false });
    setShowAddCardModal(false);
    toast.success('Card added successfully!');
  };

  const handleRemoveCard = (cardId) => {
    setPaymentCards(paymentCards.filter(card => card.id !== cardId));
    toast.success('Card removed successfully!');
  };

  const handleSetDefaultCard = (cardId) => {
    setPaymentCards(paymentCards.map(card => ({
      ...card,
      isDefault: card.id === cardId
    })));
    toast.success('Default card updated!');
  };

  const handleQuickOrder = (item) => {
    // Also add to cart for consistency across the app
    addToCart({ ...item, price: item.price || 10 });
    setSelectedFavorite(item);
    setShowQuickOrderModal(true);
  };

  const executeQuickOrder = async () => {
    try {
      setProcessingOrder(true);
      const token = localStorage.getItem('token');

      const orderData = {
        items: [{
          name: selectedFavorite.name,
          quantity: 1,
          price: selectedFavorite.price
        }],
        subtotal: selectedFavorite.price,
        deliveryFee: 2.99,
        total: selectedFavorite.price + 2.99,
        paymentMethod: 'credit_card',
        deliveryAddress: formData.addresses.find(a => a.isDefault) || formData.addresses[0] || {
          street: 'Selected Address',
          city: 'City'
        }
      };

      const response = await axios.post('http://localhost:5005/api/orders', orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        toast.success(`Order for ${selectedFavorite.name} placed successfully!`);
        setShowQuickOrderModal(false);
        fetchOrders(); // Refresh order history
      }
    } catch (error) {
      console.error('Quick order error:', error);
      toast.error('Failed to place quick order');
    } finally {
      setProcessingOrder(false);
    }
  };

  // --- UI COMPONENT ---

  if (loading && !user) {
    return (
      <div className="min-vh-100 d-flex flex-column justify-content-center align-items-center"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', }}>
        <div className="position-relative">
          <Spinner animation="border" variant="warning" size="lg" />
          <div className="position-absolute top-0 start-0 w-100 h-100 rounded-circle border border-warning border-opacity-25 blur-spin"></div>
        </div>
        <h4 className="mt-4 text-white">Loading Experience...</h4>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-vh-100 d-flex flex-column justify-content-center align-items-center"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
        <Card className="glass-effect border-0 text-center p-5" style={{ maxWidth: '400px' }}>
          <FaExclamationTriangle className="text-warning mb-3" size={40} />
          <h3 className="text-white mb-3">Access Restricted</h3>
          <p className="text-muted mb-4">Please authenticate to view this command center.</p>
          <Button variant="warning" size="lg" className="w-100 rounded-3" onClick={() => navigate('/login')}>
            Initialize Session
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="profile-page min-vh-100 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        fontFamily: 'Inter, sans-serif',
        color: '#f8fafc',
        marginTop: '30px',
        marginBottom: '-48px'
      }}
    >
      {/* 1. AMBIENT BACKGROUND LAYERS */}
      <div className="position-fixed top-0 start-0 w-100 h-100 overflow-hidden" style={{ zIndex: 0, opacity: 1 }}>
        {/* Animated Grid Pattern */}
        <div className="grid-background"></div>

        {/* Abstract Orbs */}
        <div className="blob bg-primary" style={{ top: '5%', left: '5%', animationDelay: '0s', width: '400px', height: '400px' }}></div>
        <div className="blob bg-warning" style={{ bottom: '10%', right: '5%', animationDelay: '2s', width: '350px', height: '350px' }}></div>
        <div className="blob bg-purple" style={{ top: '40%', left: '60%', animationDelay: '4s', width: '300px', height: '300px' }}></div>

        {/* Subtle Noise/Grain Overlay */}
        <div className="noise-overlay"></div>
      </div>

      <Container className="position-relative z-2 pt-5 pb-5">
        <Row className="justify-content-center g-4">
          <Col xl={12} className="px-0">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >

              {/* 2. HERO HEADER (Cover + Avatar) */}
              <div className="position-relative mb-5 rounded-4 overflow-hidden glass-panel hero-panel">
                {/* Cover Image */}
                <div className="cover-image-container"

                >
                  <Image src={coverImage} alt="Cover" fluid className="w-100 h-100 object-fit-cover" />
                  <div className="cover-overlay"></div>

                  {/* Edit Cover Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="edit-cover-btn position-absolute top-3 end-3 rounded-pill px-4 py-2 bg-white bg-opacity-10 backdrop-blur text-white border border-white border-opacity-20"
                  >
                    <FaCamera className="me-2" /> Edit Cover
                  </motion.button>
                </div>

                {/* User Info Overlay */}
                <div className="user-overlay-container d-flex flex-column flex-md-row align-items-md-end gap-4 px-4 pb-4">
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    className="avatar-wrapper position-relative"
                    style={{
                      marginTop: '100px',
                    }}
                  >
                    <div className="avatar-ring"></div>
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center text-white"
                      style={{
                        width: '120px',
                        height: '120px',
                        background: 'linear-gradient(135deg, #f97316 0%, #eab308 100%)',
                        fontSize: '3.5rem',
                        fontWeight: 800,
                        zIndex: 2,
                        border: '4px solid #1e293b'
                      }}
                    >
                      {user.avatar || user.firstName.charAt(0)}
                    </div>
                    {user.isPremium && (
                      <Badge bg="warning" className="position-absolute bottom-0 end-0 border border-dark rounded-pill px-2 py-1 z-3">
                        <FaCrown className="me-1" /> PRO
                      </Badge>
                    )}
                  </motion.div>

                  <div className="text-md-start text-center flex-grow-1 mb-2">
                    <h1 className="fw-bold text-white mb-1">{formData.firstName} {formData.lastName}</h1>
                    <p className="text-white-50 mb-2">
                      <FaEnvelope className="me-2 text-warning" /> {formData.email}
                    </p>
                    <div className="d-flex flex-wrap gap-2 justify-content-md-start justify-content-center">
                      <Badge bg="secondary" className="bg-opacity-25 border border-secondary border-opacity-50">{stats.favoriteCuisine} Lover</Badge>
                      <Badge bg="secondary" className="bg-opacity-25 border border-secondary border-opacity-50">Since {stats.memberSince}</Badge>
                    </div>
                  </div>

                  <div className="d-flex gap-3">
                    <Button variant="outline-light" size="sm" className="rounded-pill px-4" onClick={handleLogout}>
                      <FaSignOutAlt className="me-2" /> Sign Out
                    </Button>
                  </div>
                </div>
              </div>

              {/* 3. MAIN DASHBOARD CONTENT */}
              <Row className="g-4"
              >

                {/* LEFT COLUMN: NAVIGATION */}
                <Col lg={3} className="d-none d-lg-block">
                  <Card className="border-0 glass-panel sticky-top" style={{ top: '120px' }}>
                    <Card.Body className="p-4">
                      <div className="d-flex flex-column gap-2">
                        {[
                          { id: 'profile', icon: <FaUser />, label: 'Profile', color: 'text-blue-400' },
                          { id: 'addresses', icon: <FaMapMarkerAlt />, label: 'Addresses', color: 'text-green-400' },
                          { id: 'payment', icon: <FaCreditCard />, label: 'Payment Methods', color: 'text-purple-400' },
                          { id: 'orders', icon: <FaHistory />, label: 'Orders', color: 'text-yellow-400' },
                          { id: 'favorites', icon: <FaHeart />, label: 'Favorites', color: 'text-red-400' },
                          { id: 'settings', icon: <FaCog />, label: 'Settings', color: 'text-gray-400' }
                        ].map((tab) => (
                          <motion.div key={tab.id} whileHover={{ x: 5 }} whileTap={{ scale: 0.98 }}>
                            <Button
                              variant="ghost"
                              className={`w-100 text-start rounded-3 px-4 py-3 d-flex align-items-center gap-3 position-relative overflow-hidden ${activeTab === tab.id ? 'active-nav-item' : 'text-white-50 hover-glass'
                                }`}
                              onClick={() => setActiveTab(tab.id)}
                            >
                              <div className={`z-1 ${activeTab === tab.id ? 'text-white' : tab.color}`}>{tab.icon}</div>
                              <span className="z-1 fw-medium">{tab.label}</span>
                              {activeTab === tab.id && (
                                <motion.div
                                  layoutId="activeTab"
                                  className="position-absolute top-0 start-0 h-100 bg-warning rounded-3"
                                  style={{ width: '4px', opacity: 0.5 }}
                                  initial={false}
                                />
                              )}
                            </Button>
                          </motion.div>
                        ))}
                      </div>

                      {!user.isPremium && (
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Card className="bg-gradient-premium mt-4 border-0 text-white overflow-hidden">
                            <Card.Body className="text-center">
                              <FaCrown className="text-warning fs-2 mb-2" />
                              <h6 className="fw-bold">Unlock Premium</h6>
                              <Button variant="warning" size="sm" className="text-dark rounded-pill px-4 mt-2" onClick={handleUpgradeToPremium}>
                                Upgrade
                              </Button>
                            </Card.Body>
                          </Card>
                        </motion.div>
                      )}
                    </Card.Body>
                  </Card>
                </Col>

                {/* MIDDLE COLUMN: CONTENT */}
                <Col lg={6}>
                  <AnimatePresence mode="wait">

                    {/* PROFILE TAB */}
                    {activeTab === 'profile' && (
                      <motion.div
                        key="profile"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                      >
                        <Card className="glass-panel border-0">
                          <Card.Header className="bg-transparent border-0 d-flex justify-content-between align-items-center py-4 px-4">
                            <h5 className="fw-bold text-white m-0">Personal Information</h5>
                            {editing ? (
                              <div className="d-flex gap-2">
                                <Button variant="outline-secondary" size="sm" className="rounded-pill" onClick={() => setEditing(false)}><FaTimes /></Button>
                                <Button variant="success" size="sm" className="rounded-pill" onClick={handleSaveProfile}><FaSave /></Button>
                              </div>
                            ) : (
                              <Button variant="warning" size="sm" className="rounded-pill text-dark" onClick={() => setEditing(true)}><FaEdit /> Edit</Button>
                            )}
                          </Card.Header>
                          <Card.Body className="p-4">
                            <Form>
                              <Row className="g-3">
                                <Col md={6}>
                                  <Form.Label className="text-white-50 small fw-bold text-uppercase">First Name</Form.Label>
                                  <Form.Control
                                    type="text" name="firstName" value={formData.firstName}
                                    onChange={handleInputChange} disabled={!editing}
                                    className={`bg-dark bg-opacity-40 text-white border-secondary ${editing ? 'input-focus-glow' : 'bg-opacity-20'}`}
                                  />
                                </Col>
                                <Col md={6}>
                                  <Form.Label className="text-white-50 small fw-bold text-uppercase">Last Name</Form.Label>
                                  <Form.Control
                                    type="text" name="lastName" value={formData.lastName}
                                    onChange={handleInputChange} disabled={!editing}
                                    className={`bg-dark bg-opacity-40 text-white border-secondary ${editing ? 'input-focus-glow' : 'bg-opacity-20'}`}
                                  />
                                </Col>
                                <Col md={12}>
                                  <Form.Label className="text-white-50 small fw-bold text-uppercase">Email Address</Form.Label>
                                  <InputGroup>
                                    <InputGroup.Text className="bg-dark bg-opacity-40 text-muted border-secondary"><FaEnvelope /></InputGroup.Text>
                                    <Form.Control
                                      type="email" name="email" value={formData.email}
                                      onChange={handleInputChange} disabled={!editing}
                                      className={`bg-dark bg-opacity-40 text-white border-secondary ${editing ? 'input-focus-glow' : 'bg-opacity-20'}`}
                                    />
                                  </InputGroup>
                                </Col>
                                <Col md={6}>
                                  <Form.Label className="text-white-50 small fw-bold text-uppercase">Phone</Form.Label>
                                  <InputGroup>
                                    <InputGroup.Text className="bg-dark bg-opacity-40 text-muted border-secondary"><FaPhone /></InputGroup.Text>
                                    <Form.Control
                                      type="tel" name="phone" value={formData.phone}
                                      onChange={handleInputChange} disabled={!editing}
                                      className={`bg-dark bg-opacity-40 text-white border-secondary ${editing ? 'input-focus-glow' : 'bg-opacity-20'}`}
                                    />
                                  </InputGroup>
                                </Col>
                                <Col md={6}>
                                  <Form.Label className="text-white-50 small fw-bold text-uppercase">Birthday</Form.Label>
                                  <InputGroup>
                                    <InputGroup.Text className="bg-dark bg-opacity-40 text-muted border-secondary"><FaBirthdayCake /></InputGroup.Text>
                                    <Form.Control
                                      type="date" name="birthDate" value={formData.birthDate}
                                      onChange={handleInputChange} disabled={!editing}
                                      className={`bg-dark bg-opacity-40 text-white border-secondary ${editing ? 'input-focus-glow' : 'bg-opacity-20'}`}
                                    />
                                  </InputGroup>
                                </Col>
                              </Row>
                            </Form>
                          </Card.Body>
                        </Card>
                      </motion.div>
                    )}

                    {/* ADDRESSES TAB */}
                    {activeTab === 'addresses' && (
                      <motion.div
                        key="addresses"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                      >
                        <Card className="glass-panel border-0 mb-4">
                          <Card.Body className="p-4">
                            <h6 className="text-white fw-bold mb-3">Add New Location</h6>
                            <Row className="g-3">
                              <Col md={6}>
                                <Form.Control placeholder="Street" name="street" value={newAddress.street} onChange={handleAddressChange} className="bg-dark bg-opacity-40 text-white border-secondary" />
                              </Col>
                              <Col md={3}>
                                <Form.Control placeholder="City" name="city" value={newAddress.city} onChange={handleAddressChange} className="bg-dark bg-opacity-40 text-white border-secondary" />
                              </Col>
                              <Col md={3}>
                                <Form.Control placeholder="ZIP" name="zipCode" value={newAddress.zipCode} onChange={handleAddressChange} className="bg-dark bg-opacity-40 text-white border-secondary" />
                              </Col>
                              <Col md={12} className="d-flex gap-3 align-items-center">
                                <Form.Check type="checkbox" label="Set as Default" name="isDefault" checked={newAddress.isDefault} onChange={handleAddressChange} className="text-white-50" />
                                <Button variant="warning" className="rounded-pill px-4 text-dark" onClick={handleAddAddress}>Add Address</Button>
                              </Col>
                            </Row>
                          </Card.Body>
                        </Card>

                        <Row>
                          {formData.addresses.map((addr, idx) => (
                            <Col md={12} key={idx} className="mb-3">
                              <motion.div whileHover={{ scale: 1.02 }}>
                                <Card className={`h-100 glass-panel border-0 ${addr.isDefault ? 'border-warning border-2' : ''}`}>
                                  <Card.Body className="d-flex justify-content-between align-items-center">
                                    <div>
                                      <Badge bg={addr.isDefault ? 'warning' : 'secondary'} className="mb-2 text-dark fw-bold px-3 py-1">{addr.type.toUpperCase()}</Badge>
                                      <h6 className="fw-bold text-white mb-1">{addr.street}</h6>
                                      <p className="text-muted small mb-0">{addr.city}, {addr.state} {addr.zipCode}</p>
                                    </div>
                                    <div className="d-flex gap-2">
                                      {!addr.isDefault && <Button variant="outline-warning" size="sm" onClick={() => handleSetDefaultAddress(idx)} className="rounded-pill px-3">Set Default</Button>}
                                      <Button variant="outline-danger" size="sm" onClick={() => handleRemoveAddress(idx)} className="rounded-circle"><FaTrash size={12} /></Button>
                                    </div>
                                  </Card.Body>
                                </Card>
                              </motion.div>
                            </Col>
                          ))}
                        </Row>
                      </motion.div>
                    )}

                    {/* ORDERS TAB */}
                    {activeTab === 'orders' && (
                      <motion.div
                        key="orders"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                      >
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
                          <div className="position-relative">
                            {orders.map((order, idx) => (
                              <motion.div
                                key={order._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="position-relative ps-5 mb-4"
                              >
                                {/* Visual Timeline Line */}
                                <div className="position-absolute start-0 top-0 bottom-0 ms-1 d-flex flex-column align-items-center z-1" style={{ width: '4px' }}>
                                  <div className="w-100 h-100 bg-secondary bg-opacity-25"></div>
                                  <div className={`position-absolute top-8 w-3 h-3 rounded-full shadow-glow ${order.orderStatus === 'delivered' ? 'bg-success' : 'bg-warning'}`}></div>
                                </div>

                                <motion.div whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)' }}>
                                  <Card className="glass-panel border-0 overflow-hidden">
                                    <Card.Body className="p-0">
                                      <div className="d-flex">
                                        <div className="bg-warning d-flex align-items-center justify-content-center" style={{ width: '80px' }}>
                                          <FaUtensils className="text-dark fs-2" />
                                        </div>
                                        <div className="p-3 flex-grow-1 d-flex justify-content-between align-items-center w-100">
                                          <div>
                                            <h6 className="fw-bold text-white mb-1">
                                              {order.items?.length > 0 ? `${order.items[0].name}${order.items.length > 1 ? ` +${order.items.length - 1} more` : ''}` : 'Food Order'}
                                            </h6>
                                            <small className="text-white-50"><FaCalendarAlt className="me-1 text-warning" /> {new Date(order.createdAt).toLocaleDateString()}</small>
                                          </div>
                                          <div className="text-end">
                                            <h5 className="text-warning fw-bold mb-1">${order.total?.toFixed(2) || '0.00'}</h5>
                                            <Badge
                                              bg={order.orderStatus === 'delivered' ? 'success' : order.orderStatus === 'cancelled' ? 'danger' : 'warning'}
                                              className="rounded-pill px-3 py-1 text-dark bg-opacity-90 uppercase tracking-widest font-black"
                                              style={{ fontSize: '10px' }}
                                            >
                                              {order.orderStatus?.replace(/_/g, ' ') || 'PENDING'}
                                            </Badge>
                                          </div>
                                        </div>
                                      </div>
                                    </Card.Body>
                                  </Card>
                                </motion.div>
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* FAVORITES TAB (Grid with Images) */}
                    {activeTab === 'favorites' && (
                      <motion.div
                        key="favorites"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                      >
                        {favorites.length === 0 ? (
                          <Card className="glass-panel border-0 text-center py-5">
                            <Card.Body>
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", duration: 0.5 }}
                                className="w-24 h-24 bg-white bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                              >
                                <FaHeart className="text-white-50 fs-1" />
                              </motion.div>
                              <h4 className="text-white fw-bold mb-2">No Favorites Yet</h4>
                              <p className="text-white-50 mb-4 max-w-md mx-auto">
                                Start adding your favorite dishes from our menu to see them here!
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
                            {favorites.map((item, idx) => (
                              <Col md={6} key={item._id || idx}>
                                <motion.div whileHover={{ y: -10 }} whileTap={{ scale: 0.95 }}>
                                  <Card className="glass-panel border-0 overflow-hidden h-100 group">
                                    <div className="position-relative overflow-hidden" style={{ height: '180px' }}>
                                      <Image src={item.image} fluid className="w-100 h-100 object-fit-cover" />
                                      <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="position-absolute top-3 end-3 bg-white rounded-circle p-2 shadow-lg cursor-pointer z-2"
                                        onClick={() => toggleFavorite(item)}
                                      >
                                        <FaHeart className="text-danger" />
                                      </motion.div>
                                    </div>
                                    <Card.Body className="p-3 d-flex flex-column justify-content-between bg-dark bg-opacity-30">
                                      <div>
                                        <h6 className="fw-bold text-white mb-1">{item.name}</h6>
                                        <small className="text-white-50">{item.category}</small>
                                      </div>
                                      <div className="d-flex justify-content-between align-items-center mt-2">
                                        <span className="text-warning"><FaStar /> {item.rating}</span>
                                        <div className="d-flex gap-2">
                                          <Button variant="outline-warning" size="sm" className="rounded-pill px-3" onClick={() => addToCart(item)}>
                                            + Cart
                                          </Button>
                                          <Button variant="warning" size="sm" className="rounded-pill px-3 text-dark fw-bold" onClick={() => handleQuickOrder(item)}>
                                            Buy Now
                                          </Button>
                                        </div>
                                      </div>
                                    </Card.Body>
                                  </Card>
                                </motion.div>
                              </Col>
                            ))}
                          </Row>
                        )}
                      </motion.div>
                    )}

                    {/* PAYMENT METHODS TAB */}
                    {activeTab === 'payment' && (
                      <motion.div
                        key="payment"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                      >
                        <div className="d-flex justify-content-between align-items-center mb-4">
                          <h4 className="text-white fw-bold mb-0">Payment Methods</h4>
                          <Button
                            variant="warning"
                            size="sm"
                            className="rounded-pill px-4 text-dark fw-bold"
                            onClick={() => setShowAddCardModal(true)}
                          >
                            <FaCreditCard className="me-2" /> Add New Card
                          </Button>
                        </div>

                        {paymentCards.length === 0 ? (
                          <Card className="glass-panel border-0 text-center py-5">
                            <Card.Body>
                              <div className="w-20 h-20 bg-white bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                                <FaCreditCard className="text-white-50 fs-1" />
                              </div>
                              <h5 className="text-white mb-2">No Payment Methods</h5>
                              <p className="text-white-50 mb-4">Add a card to make checkout faster</p>
                              <Button
                                variant="outline-warning"
                                className="rounded-pill px-4"
                                onClick={() => setShowAddCardModal(true)}
                              >
                                Add Your First Card
                              </Button>
                            </Card.Body>
                          </Card>
                        ) : (
                          <Row className="g-4">
                            {paymentCards.map((card, idx) => (
                              <Col md={6} key={card.id}>
                                <motion.div
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: idx * 0.1 }}
                                  whileHover={{ y: -5 }}
                                >
                                  <Card className="glass-panel border-0 overflow-hidden position-relative">
                                    {card.isDefault && (
                                      <div className="position-absolute top-3 start-3 z-3">
                                        <Badge bg="success" className="rounded-pill px-3 py-1">
                                          <FaCheck className="me-1" /> Default
                                        </Badge>
                                      </div>
                                    )}
                                    <div
                                      className="p-4"
                                      style={{
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        minHeight: '180px'
                                      }}
                                    >
                                      <div className="d-flex justify-content-between align-items-start mb-4">
                                        <div className="text-white text-opacity-75 small fw-bold">
                                          {card.cardType === 'Visa' ? <FaCcVisa className="fs-2" /> : <FaCcMastercard className="fs-2" />}
                                        </div>
                                        <Button
                                          variant="link"
                                          size="sm"
                                          className="text-white p-0"
                                          onClick={() => handleRemoveCard(card.id)}
                                        >
                                          <FaTrash />
                                        </Button>
                                      </div>
                                      <div className="text-white fw-bold mb-3" style={{ letterSpacing: '0.1em', fontSize: '1.1rem' }}>
                                        •••• •••• •••• {card.lastFour}
                                      </div>
                                      <div className="d-flex justify-content-between align-items-end">
                                        <div>
                                          <div className="text-white text-opacity-50 small">Card Holder</div>
                                          <div className="text-white fw-bold small">{card.cardHolder}</div>
                                        </div>
                                        <div>
                                          <div className="text-white text-opacity-50 small">Expires</div>
                                          <div className="text-white fw-bold small">{card.expiryDate}</div>
                                        </div>
                                      </div>
                                    </div>
                                    {!card.isDefault && (
                                      <Card.Footer className="bg-dark bg-opacity-30 border-0 p-3">
                                        <Button
                                          variant="outline-warning"
                                          size="sm"
                                          className="w-100 rounded-pill"
                                          onClick={() => handleSetDefaultCard(card.id)}
                                        >
                                          Set as Default
                                        </Button>
                                      </Card.Footer>
                                    )}
                                  </Card>
                                </motion.div>
                              </Col>
                            ))}
                          </Row>
                        )}
                      </motion.div>
                    )}

                    {/* SETTINGS TAB */}
                    {activeTab === 'settings' && (
                      <motion.div
                        key="settings"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                      >
                        <Card className="glass-panel border-0 mb-3">
                          <Card.Body className="p-4">
                            <h6 className="text-white fw-bold mb-4">Notification Preferences</h6>
                            <div className="d-flex justify-content-between align-items-center mb-4 pb-4 border-bottom border-secondary border-opacity-25">
                              <div>
                                <h6 className="fw-medium text-white">Email Newsletter</h6>
                                <small className="text-muted">Weekly food tips and trends</small>
                              </div>
                              <Form.Switch checked={formData.newsletter} onChange={handleInputChange} name="newsletter" disabled={!editing} />
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                              <div>
                                <h6 className="fw-medium text-white">Special Offers</h6>
                                <small className="text-muted">Exclusive discounts and deals</small>
                              </div>
                              <Form.Switch checked={formData.specialOffers} onChange={handleInputChange} name="specialOffers" disabled={!editing} />
                            </div>
                          </Card.Body>
                        </Card>

                        <Card className="glass-panel border-0 mb-3">
                          <Card.Body className="p-4 d-flex justify-content-between align-items-center">
                            <div>
                              <h6 className="fw-bold text-white mb-1">Account Security</h6>
                              <small className="text-muted">Change your password</small>
                            </div>
                            <Button variant="outline-secondary" size="sm" className="rounded-circle" onClick={() => setShowPasswordModal(true)}>
                              <FaLock />
                            </Button>
                          </Card.Body>
                        </Card>

                        <Card className="glass-panel border-0 border-danger bg-danger bg-opacity-5">
                          <Card.Body className="p-4 d-flex justify-content-between align-items-center">
                            <div>
                              <h6 className="fw-bold text-danger mb-1">Delete Account</h6>
                              <small className="text-muted">Permanently remove your data</small>
                            </div>
                            <Button variant="outline-danger" size="sm" className="rounded-pill px-4" onClick={() => setShowDeleteModal(true)}>
                              Delete
                            </Button>
                          </Card.Body>
                        </Card>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Col>

                {/* RIGHT COLUMN: STATS & INSIGHTS */}
                <Col lg={3} className="d-none d-lg-block">
                  <div className="sticky-top" style={{ top: '120px' }}>
                    <Row className="g-3">
                      <Col md={12}>
                        <motion.div whileHover={{ y: -5 }}>
                          <Card className="glass-panel border-0 text-white h-100 bg-gradient-stats">
                            <Card.Body className="p-4 text-center">
                              <div className="mb-3 bg-white bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                                <FaWallet className="text-warning fs-4" />
                              </div>
                              <h3 className="fw-bold mb-1">${stats.totalSpent.toFixed(0)}</h3>
                              <small className="text-white-50">Total Spent</small>
                              <div className="mt-3 pt-3 border-top border-white border-opacity-10">
                                <small className="text-success fw-bold"><FaChartLine /> +15% vs last month</small>
                              </div>
                            </Card.Body>
                          </Card>
                        </motion.div>
                      </Col>
                      <Col md={6}>
                        <Card className="glass-panel border-0 text-white h-100 text-center">
                          <Card.Body className="p-3">
                            <FaHistory className="text-warning fs-3 mb-2" />
                            <h5 className="fw-bold">{stats.totalOrders}</h5>
                            <small className="text-muted">Orders</small>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col md={6}>
                        <Card className="glass-panel border-0 text-white h-100 text-center">
                          <Card.Body className="p-3">
                            <FaHeart className="text-danger fs-3 mb-2" />
                            <h5 className="fw-bold">{favorites.length}</h5>
                            <small className="text-muted">Saved</small>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>

                    <Card className="glass-panel border-0 mt-4 text-white">
                      <Card.Body className="text-center p-4">
                        <div className="bg-warning bg-opacity-20 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                          <FaHeadset className="text-warning fs-3" />
                        </div>
                        <h6 className="fw-bold mb-2">Need Help?</h6>
                        <p className="text-muted small mb-3">24/7 Premium Support</p>
                        <Button variant="outline-warning" size="sm" className="rounded-pill px-4 text-warning">Contact Us</Button>
                      </Card.Body>
                    </Card>
                  </div>
                </Col>

              </Row>
            </motion.div>
          </Col>
        </Row>
      </Container>

      {/* ADD CARD MODAL */}
      <Modal show={showAddCardModal} onHide={() => setShowAddCardModal(false)} centered contentClassName="glass-panel border-0 rounded-4">
        <Modal.Header closeButton className="bg-transparent border-0">
          <Modal.Title className="text-white fw-bold d-flex align-items-center gap-2">
            <FaCreditCard className="text-warning" /> Add Payment Card
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <Form>
            <Form.Group className="mb-3">
              <Form.Label className="text-white-50 small fw-bold uppercase">Card Number</Form.Label>
              <Form.Control
                type="text"
                placeholder="1234 5678 9012 3456"
                maxLength="16"
                value={newCard.cardNumber}
                onChange={(e) => setNewCard({ ...newCard, cardNumber: e.target.value.replace(/\s/g, '') })}
                className="bg-white bg-opacity-10 border-white border-opacity-20 text-white py-3 rounded-xl"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="text-white-50 small fw-bold uppercase">Card Holder Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="JOHN DOE"
                value={newCard.cardHolder}
                onChange={(e) => setNewCard({ ...newCard, cardHolder: e.target.value.toUpperCase() })}
                className="bg-white bg-opacity-10 border-white border-opacity-20 text-white py-3 rounded-xl"
              />
            </Form.Group>
            <Row>
              <Col>
                <Form.Group className="mb-3">
                  <Form.Label className="text-white-50 small fw-bold uppercase">Expiry Date</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="MM/YY"
                    maxLength="5"
                    value={newCard.expiryDate}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '');
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4);
                      }
                      setNewCard({ ...newCard, expiryDate: value });
                    }}
                    className="bg-white bg-opacity-10 border-white border-opacity-20 text-white py-3 rounded-xl"
                  />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group className="mb-3">
                  <Form.Label className="text-white-50 small fw-bold uppercase">CVV</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="***"
                    maxLength="3"
                    value={newCard.cvv}
                    onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value.replace(/\D/g, '') })}
                    className="bg-white bg-opacity-10 border-white border-opacity-20 text-white py-3 rounded-xl"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-4">
              <Form.Check
                type="checkbox"
                label="Set as default payment method"
                checked={newCard.isDefault}
                onChange={(e) => setNewCard({ ...newCard, isDefault: e.target.checked })}
                className="text-white-50"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="bg-transparent border-0">
          <Button variant="outline-secondary" onClick={() => setShowAddCardModal(false)}>Cancel</Button>
          <Button variant="warning" className="px-4 fw-bold" onClick={handleAddCard}>
            <FaCheck className="me-2" /> Add Card
          </Button>
        </Modal.Footer>
      </Modal>

      {/* MODALS */}
      <Modal show={showPasswordModal} onHide={() => setShowPasswordModal(false)} centered contentClassName="glass-modal">
        <Modal.Header closeButton className="bg-transparent border-0">
          <Modal.Title className="text-white fw-bold">Security Update</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label className="text-white-50">Current Password</Form.Label>
              <Form.Control type="password" name="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} className="bg-dark text-white border-secondary" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="text-white-50">New Password</Form.Label>
              <Form.Control type="password" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} className="bg-dark text-white border-secondary" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="text-white-50">Confirm Password</Form.Label>
              <Form.Control type="password" name="confirmPassword" value={passwordData.confirmPassword} onChange={handlePasswordChange} className="bg-dark text-white border-secondary" />
              {passwordData.newPassword !== passwordData.confirmPassword && <div className="text-danger small mt-1">Mismatch</div>}
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="bg-transparent border-0">
          <Button variant="outline-secondary" onClick={() => setShowPasswordModal(false)}>Cancel</Button>
          <Button variant="warning" onClick={handleChangePassword}>Update</Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered contentClassName="glass-modal">
        <Modal.Header closeButton className="bg-transparent border-0">
          <Modal.Title className="text-danger fw-bold">Delete Account</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="danger" className="bg-danger bg-opacity-10 border-danger text-danger">
            This action is permanent and irreversible.
          </Alert>
          <Form.Control type="text" placeholder="Type DELETE to confirm" className="bg-dark text-white border-secondary" />
        </Modal.Body>
        <Modal.Footer className="bg-transparent border-0">
          <Button variant="outline-secondary" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDeleteAccount}>Delete</Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showQuickOrderModal} onHide={() => setShowQuickOrderModal(false)} centered contentClassName="glass-panel border-0 rounded-4 overflow-hidden">
        <Modal.Body className="p-0">
          {selectedFavorite && (
            <div>
              <div className="position-relative" style={{ height: '200px' }}>
                <Image src={selectedFavorite.image} className="w-100 h-100 object-fit-cover" />
                <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-40"></div>
                <div className="position-absolute bottom-3 start-3">
                  <h4 className="text-white fw-bold mb-0">{selectedFavorite.name}</h4>
                  <small className="text-white-50">{selectedFavorite.restaurant}</small>
                </div>
              </div>
              <div className="p-4 bg-dark bg-opacity-50">
                <div className="d-flex justify-content-between mb-3 border-bottom border-white border-opacity-10 pb-2">
                  <span className="text-white-50 small uppercase tracking-widest">Order Summary</span>
                  <span className="text-white fw-bold">${selectedFavorite.price.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-3 border-bottom border-white border-opacity-10 pb-2">
                  <span className="text-white-50 small uppercase tracking-widest">Delivery Fee</span>
                  <span className="text-white fw-bold">$2.99</span>
                </div>
                <div className="d-flex justify-content-between mb-4">
                  <span className="text-orange-500 fw-black uppercase tracking-widest">Grand Total</span>
                  <span className="text-orange-500 fw-black fs-4">${(selectedFavorite.price + 2.99).toFixed(2)}</span>
                </div>

                <div className="bg-white bg-opacity-10 p-3 rounded-3 mb-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="w-10 h-10 rounded-circle bg-success bg-opacity-20 d-flex align-items-center justify-content-center">
                      <FaCcVisa className="text-success" />
                    </div>
                    <div>
                      <div className="text-white small fw-bold">•••• •••• •••• 4242</div>
                      <div className="text-white-50 text-[10px] uppercase">One-Click Pay Enabled</div>
                    </div>
                  </div>
                </div>

                <Button
                  variant="warning"
                  className="w-100 rounded-pill py-3 text-dark fw-black uppercase tracking-widest d-flex align-items-center justify-content-center gap-2"
                  onClick={executeQuickOrder}
                  disabled={processingOrder}
                >
                  {processingOrder ? (
                    <Spinner size="sm" animation="border" />
                  ) : (
                    <>
                      Confirm & Pay <FaWallet />
                    </>
                  )}
                </Button>
                <button
                  className="w-100 bg-transparent border-0 text-white-50 small mt-3 hover:text-white transition-colors"
                  onClick={() => setShowQuickOrderModal(false)}
                >
                  Cancel Order
                </button>
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>

      {/* ADVANCED STYLES */}
      <style>{`
        /* 1. Glass Panel Style */
        .glass-panel {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }

        /* 2. Grid Background Animation */
        .grid-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 200%;
          height: 200%;
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          transform: perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px);
          animation: gridMove 20s linear infinite;
        }

        @keyframes gridMove {
          0% { transform: perspective(500px) rotateX(60deg) translateY(0) translateZ(-200px); }
          100% { transform: perspective(500px) rotateX(60deg) translateY(40px) translateZ(-200px); }
        }

        /* 3. Floating Blobs */
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
          animation: floatBlob 10s infinite ease-in-out;
        }
        .bg-purple { background: #a855f7; }
        .bg-primary { background: #3b82f6; }
        .bg-warning { background: #f97316; }

        @keyframes floatBlob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -20px) scale(1.1); }
        }

        /* 4. Noise Overlay */
        .noise-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.05%22/%3E%3C/svg%3E');
          opacity: 0.4;
          pointer-events: none;
        }

        /* 5. Hero Panel Specifics */
        .hero-panel {
          padding: 0;
          box-shadow: 0 20px 50px -12px rgba(0,0,0,0.5);
        }
        
        .cover-image-container {
          height: 250px;
          position: relative;
          overflow: hidden;
        }

        .cover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, transparent 0%, #0f172a 100%);
        }

        .user-overlay-container {
          margin-top: -60px;
          position: relative;
          z-index: 10;
        }

        .avatar-ring {
          position: absolute;
          top: -5px;
          left: -5px;
          width: 130px;
          height: 130px;
          border-radius: 50%;
          border: 4px solid transparent;
          background: linear-gradient(#0f172a, #0f172a) padding-box,
                      linear-gradient(to right, #f97316, #eab308) border-box;
          -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: destination-out;
          mask-composite: exclude;
          z-index: 1;
        }

        .edit-cover-btn {
          backdrop-filter: blur(8px);
          transition: all 0.3s ease;
        }

        .edit-cover-btn:hover {
          background: rgba(255,255,255,0.2);
        }

        /* 6. Interactive Elements */
        .active-nav-item {
          background: rgba(249, 115, 22, 0.1) !important;
          color: white !important;
          border-left: 3px solid #f97316;
        }

        .hover-glass:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .input-focus-glow:focus {
          box-shadow: 0 0 0 4px rgba(249, 115, 22, 0.2);
          border-color: rgba(249, 115, 22, 0.5);
        }

        .bg-gradient-stats {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(30, 41, 59, 0.4));
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .bg-gradient-premium {
           background: linear-gradient(135deg, #4c1d95 0%, #2e1065 100%);
           border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .glass-modal .modal-content {
          background: rgba(15, 23, 42, 0.95) !important;
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          color: white;
          border-radius: 20px;
        }
        
        .shadow-glow {
           box-shadow: 0 0 15px rgba(249, 115, 22, 0.4);
        }

        .group-hover\:opacity-0:hover {
           opacity: 0;
        }
      `}</style>
    </motion.div>
  );
};

export default ProfilePage;