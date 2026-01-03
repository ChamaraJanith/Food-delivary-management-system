import { useState, useEffect, useMemo } from 'react';
import {
  Container, Row, Col, Card, Button, Badge,
  Form, InputGroup, Dropdown
} from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaSearch, FaFilter, FaStar, FaFire, FaLeaf,
  FaPlus, FaMinus, FaHeart, FaShoppingCart,
  FaDollarSign, FaSortAmountDown, FaSortAmountUp, FaTag,
  FaTimes, FaCheck, FaPepperHot
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { useCart } from '../context/CartContext';

const MenuPage = () => {
  const { addToCart, cartItems, toggleCart } = useCart();

  // State for products and lifecycle
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // State for filtering and sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [activeFilters, setActiveFilters] = useState({
    vegetarian: false,
    vegan: false,
    spicy: false,
    popular: false,
    discount: false,
  });
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;
  const [favorites, setFavorites] = useState([]);
  const [user, setUser] = useState(null);

  // Load user and favorites
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (storedUser && token) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      // Fetch latest user data to get backend favorites
      const fetchUserData = async () => {
        try {
          const response = await fetch('http://localhost:5005/api/users/me', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          const result = await response.json();
          if (result.success) {
            // Map populated objects to IDs for consistency in MenuPage
            const favoritedIds = (result.user.favoriteProducts || []).map(f => typeof f === 'object' ? f._id : f);
            setFavorites(favoritedIds);
          }
        } catch (error) {
          console.error('Failed to fetch user favorites:', error);
        }
      };
      fetchUserData();
    }
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5005/api/products');
        const result = await response.json();
        if (result.success) {
          setFoodItems(result.data);
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
        toast.error('Could not load products. Please check if backend is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Derived categories
  const categories = useMemo(() => {
    const base = [
      { id: 'all', name: 'All Items', icon: '🍽️' },
      { id: 'pizza', name: 'Pizza', icon: '🍕' },
      { id: 'burger', name: 'Burgers', icon: '🍔' },
      { id: 'sushi', name: 'Sushi', icon: '🍣' },
      { id: 'pasta', name: 'Pasta', icon: '🍝' },
      { id: 'salad', name: 'Salads', icon: '🥗' },
      { id: 'dessert', name: 'Desserts', icon: '🍰' },
      { id: 'drinks', name: 'Drinks', icon: '🥤' },
    ];
    return base.map(cat => ({
      ...cat,
      count: cat.id === 'all' ? foodItems.length : foodItems.filter(i => i.category.toLowerCase() === cat.id).length
    }));
  }, [foodItems]);

  // Filtering Logic
  const filteredItems = useMemo(() => {
    let filtered = foodItems.filter(item => item.isAvailable !== false);

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category.toLowerCase() === selectedCategory);
    }

    if (activeFilters.vegetarian) filtered = filtered.filter(item => item.isVegetarian);
    if (activeFilters.vegan) filtered = filtered.filter(item => item.isVegan);
    if (activeFilters.spicy) filtered = filtered.filter(item => (item.spiceLevel || 0) > 0);
    if (activeFilters.popular) filtered = filtered.filter(item => item.tags?.includes('popular'));
    if (activeFilters.discount) filtered = filtered.filter(item => item.originalPrice > item.price);

    filtered = filtered.filter(item => item.price >= priceRange[0] && item.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
      case 'rating': filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
      default: filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return filtered;
  }, [searchTerm, selectedCategory, activeFilters, priceRange, sortBy, foodItems]);

  const paginatedItems = filteredItems.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const handleToggleFavorite = async (item) => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please login to save favorites!');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5005/api/users/toggle-favorite/${item._id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (result.success) {
        // Ensure we store IDs as strings in the favorites state for consistency
        const favoritedIds = result.favoriteProducts.map(f => typeof f === 'object' ? f._id : f);
        setFavorites(favoritedIds);
        toast.success(result.message);
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      toast.error('Error updating favorites');
    }
  };

  const isFavorite = (id) => favorites.includes(id);

  const handleFilterToggle = (key) => {
    setActiveFilters(prev => ({ ...prev, [key]: !prev[key] }));
    setPage(1);
  };

  return (
    <div className="relative pt-20 min-vh-100 bg-black">
      {loading ? (
        <div className="min-vh-100 d-flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-warning border-t-transparent rounded-full shadow-lg"
          />
        </div>
      ) : (
        <>
          {/* Decorative Blobs */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-warning/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-danger/10 blur-[120px] rounded-full" />
          </div>

          <Container className="relative z-10 py-5">
            {/* Hero */}
            <Row className="mb-5 align-items-center">
              <Col lg={7}>
                <Badge bg="transparent" className="border border-warning text-warning px-3 py-2 rounded-pill mb-3 uppercase tracking-widest fw-bold">
                  <FaFire className="me-2" /> Taste the Evolution
                </Badge>
                <h1 className="display-3 fw-black text-white mb-4">
                  Delicious <span className="text-warning">Universe</span>
                </h1>
                <p className="text-white-50 fs-5 mb-5 max-w-xl">
                  Explore our curated menu of gourmet delights, crafted with passion and delivered with speed.
                </p>

                {/* Search */}
                <InputGroup className="bg-white-5 backdrop-blur-md rounded-4 border border-white-10 overflow-hidden mb-4" style={{ maxWidth: '500px' }}>
                  <InputGroup.Text className="bg-transparent border-0 text-warning ps-3">
                    <FaSearch />
                  </InputGroup.Text>
                  <Form.Control
                    placeholder="Search your craving..."
                    className="bg-transparent border-0 text-white py-3 shadow-none placeholder:text-white-50"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Col>
            </Row>

            {/* Filters Bar */}
            <div className="sticky-top py-3 mb-5" style={{ top: '80px', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(20px)', zIndex: 100, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="d-flex flex-wrap gap-3 align-items-center justify-content-between">
                <div className="d-flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <Button
                      key={cat.id}
                      variant={selectedCategory === cat.id ? 'warning' : 'outline-light'}
                      className={`rounded-pill px-4 py-2 border-white-10 transition-all ${selectedCategory === cat.id ? 'fw-bold text-dark shadow-glow' : 'text-white-50'}`}
                      onClick={() => { setSelectedCategory(cat.id); setPage(1); }}
                    >
                      <span className="me-2">{cat.icon}</span> {cat.name} <small className="ms-1 opacity-50">({cat.count})</small>
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <Row className="g-4">
              {paginatedItems.length > 0 ? paginatedItems.map((item) => (
                <Col key={item._id} xl={3} lg={4} md={6}>
                  <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} whileHover={{ y: -10 }}>
                    <Card className="h-100 border-white-10 bg-white-5 rounded-5 overflow-hidden backdrop-blur-md transition-all hover-border-warning">
                      <div className="position-relative" style={{ height: '220px', background: `url(${item.image}) center/cover` }}>
                        <div className="position-absolute top-3 end-3 d-flex flex-column gap-2">
                          <Button
                            variant="white-10"
                            className="rounded-circle p-2 backdrop-blur-md border-0 text-white"
                            onClick={() => handleToggleFavorite(item)}
                          >
                            <FaHeart className={isFavorite(item._id) ? 'text-danger' : 'text-white-50'} />
                          </Button>
                        </div>
                        {item.originalPrice > item.price && (
                          <Badge bg="danger" className="position-absolute top-3 start-3 rounded-pill px-3">OFFER</Badge>
                        )}
                      </div>
                      <Card.Body className="p-4">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <h5 className="text-white fw-bold mb-0">{item.name}</h5>
                          <div className="d-flex align-items-center text-warning smallest fw-bold">
                            <FaStar className="me-1" /> {item.rating}
                          </div>
                        </div>
                        <p className="text-white-50 smallest mb-4 line-clamp-2">{item.description}</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <span className="text-warning fw-900 fs-4">${item.price.toFixed(2)}</span>
                            {item.originalPrice > item.price && (
                              <span className="text-white-20 text-decoration-line-through ms-2 smallest">${item.originalPrice.toFixed(2)}</span>
                            )}
                          </div>
                          <Button
                            variant="warning"
                            className="rounded-circle w-10 h-10 d-flex align-items-center justify-content-center p-0 shadow-glow"
                            onClick={() => { addToCart(item); toast.success('Added to cart!'); }}
                          >
                            <FaPlus />
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              )) : (
                <Col xs={12} className="text-center py-5">
                  <div className="py-5 text-white-50 opacity-50">
                    <FaSearch size={50} className="mb-4 d-block mx-auto text-warning" />
                    <h3>No items found</h3>
                    <p>Try adjusting your search or filters</p>
                  </div>
                </Col>
              )}
            </Row>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center gap-2 mt-5 pt-5">
                {[...Array(totalPages)].map((_, i) => (
                  <Button
                    key={i}
                    variant={page === i + 1 ? 'warning' : 'outline-light'}
                    className={`rounded-3 w-12 h-12 border-white-10 ${page === i + 1 ? 'text-dark fw-bold' : ''}`}
                    onClick={() => { setPage(i + 1); window.scrollTo({ top: 400, behavior: 'smooth' }); }}
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>
            )}
          </Container>

          {/* Floating Action Button for Cart */}
          <motion.div
            className="fixed bottom-10 right-10"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{ zIndex: 1000 }}
          >
            <Button
              variant="warning"
              className="rounded-circle w-16 h-16 shadow-glow d-flex align-items-center justify-content-center p-0 position-relative"
              onClick={toggleCart}
            >
              <FaShoppingCart size={24} className="text-dark" />
              {cartItems.length > 0 && (
                <Badge bg="danger" className="position-absolute top-0 end-0 rounded-circle border border-dark" style={{ transform: 'translate(25%, -25%)' }}>
                  {cartItems.length}
                </Badge>
              )}
            </Button>
          </motion.div>
        </>
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
        .bg-white-5 { background: rgba(255, 255, 255, 0.05); }
        .bg-white-10 { background: rgba(255, 255, 255, 0.1); }
        .border-white-10 { border-color: rgba(255, 255, 255, 0.1) !important; }
        .text-white-50 { color: rgba(255, 255, 255, 0.5) !important; }
        .text-white-20 { color: rgba(255, 255, 255, 0.2) !important; }
        .fw-black { font-weight: 900; }
        .fw-900 { font-weight: 900; }
        .shadow-glow { box-shadow: 0 0 20px rgba(245, 158, 11, 0.3) !important; }
        .smallest { font-size: 0.75rem; }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .hover-border-warning:hover { border-color: #f59e0b !important; }
        .w-12 { width: 3rem; }
        .h-12 { height: 3rem; }
        .w-16 { width: 4rem; }
        .h-16 { height: 4rem; }
        .w-10 { width: 2.5rem; }
        .h-10 { height: 2.5rem; }
      `}} />
    </div>
  );
};

export default MenuPage;