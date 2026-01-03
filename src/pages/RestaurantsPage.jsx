import { useState, useMemo, useRef, useEffect } from 'react';
import {
  Container, Row, Col, Card, Button, Badge,
  Form, InputGroup, Dropdown, Modal
} from 'react-bootstrap';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  FaSearch, FaFilter, FaStar, FaMapMarkerAlt, FaMotorcycle,
  FaClock, FaDollarSign, FaHeart, FaPhone, FaGlobe,
  FaCheck, FaTimes, FaSortAmountDown, FaSortAmountUp,
  FaFire, FaCrown, FaLeaf, FaShieldAlt, FaUtensils,
  FaDirections, FaShareAlt, FaTag, FaEnvelope, FaLink,
  FaRegClock, FaBicycle, FaUtensilSpoon, FaChevronRight
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { Link } from 'react-router-dom';
import TiltCard from '../components/ui/TiltCard';
import AnimatedCounter from '../components/ui/AnimatedCounter';

const RestaurantsPage = () => {
  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [page, setPage] = useState(1);
  const [showRestaurantModal, setShowRestaurantModal] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [typingText, setTypingText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);

  const heroPhrases = ['Culinary Hidden Gems', 'Top Rated Kitchens', 'Local Favorites'];
  const itemsPerPage = 9;

  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTypingText(heroPhrases[typingIndex].slice(0, typingText.length + 1));

      if (typingText === heroPhrases[typingIndex]) {
        setTimeout(() => {
          setTypingText('');
          setTypingIndex((typingIndex + 1) % heroPhrases.length);
        }, 1500);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [typingText, typingIndex]);

  // Cuisine categories
  const cuisines = [
    { id: 'all', name: 'All', icon: '🍽️', count: 156 },
    { id: 'italian', name: 'Italian', icon: '🍕', count: 24 },
    { id: 'american', name: 'American', icon: '🍔', count: 18 },
    { id: 'japanese', name: 'Japanese', icon: '🍣', count: 32 },
    { id: 'mexican', name: 'Mexican', icon: '🌮', count: 16 },
    { id: 'indian', name: 'Indian', icon: '🍛', count: 22 },
    { id: 'chinese', name: 'Chinese', icon: '🥡', count: 28 },
    { id: 'vegetarian', name: 'Vegan', icon: '🥗', count: 36 },
  ];

  // Restaurant data
  const restaurants = useMemo(() => [
    {
      id: 1,
      name: "Pizza Palace",
      description: "Authentic Italian pizzas made with imported ingredients and wood-fired perfection. Every slice is a journey to Naples.",
      rating: 4.8,
      reviews: 1245,
      cuisine: ["italian", "pizza"],
      priceLevel: 2,
      deliveryFee: 2.99,
      minOrder: 15,
      deliveryTime: "25-35 min",
      distance: "1.2 km",
      tags: ["premium", "family-friendly", "vegetarian-options"],
      features: ["Live Tracking", "Contactless Delivery", "Family Meals"],
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop",
      address: "123 Pizza Street, New York",
      phone: "(123) 456-7890",
      website: "www.pizzapalace.com",
      hours: "10:00 AM - 11:00 PM",
      isOpen: true,
      discount: "20% OFF",
      promoted: true,
    },
    {
      id: 2,
      name: "Burger Barn",
      description: "Gourmet burgers with hand-cut fries and craft beers. Voted best burger in town five years in a row!",
      rating: 4.7,
      reviews: 892,
      cuisine: ["american", "burger"],
      priceLevel: 2,
      deliveryFee: 1.99,
      minOrder: 12,
      deliveryTime: "20-30 min",
      distance: "0.8 km",
      tags: ["popular", "quick-delivery", "kids-menu"],
      features: ["Fast Delivery", "Party Orders", "Custom Burgers"],
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&auto=format&fit=crop",
      address: "456 Burger Avenue, New York",
      phone: "(123) 456-7891",
      website: "www.burgerbarn.com",
      hours: "11:00 AM - 12:00 AM",
      isOpen: true,
      discount: "Free Fries",
      promoted: true,
    },
    {
      id: 3,
      name: "Sushi Zen",
      description: "Fresh sushi and authentic Japanese cuisine prepared by master chefs. Pure elegance in every bite.",
      rating: 4.9,
      reviews: 567,
      cuisine: ["japanese", "sushi"],
      priceLevel: 3,
      deliveryFee: 3.99,
      minOrder: 25,
      deliveryTime: "30-40 min",
      distance: "2.1 km",
      tags: ["premium", "fresh", "healthy"],
      features: ["Omakase Menu", "Sushi Making Kits", "Premium Delivery"],
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&auto=format&fit=crop",
      address: "789 Sushi Road, New York",
      phone: "(123) 456-7892",
      website: "www.sushizen.com",
      hours: "12:00 PM - 10:00 PM",
      isOpen: true,
      discount: "15% OFF",
      promoted: false,
    },
    {
      id: 4,
      name: "Wok & Roll",
      description: "Classic Chinese dishes with a modern twist. High-heat wok cooking for that smoky and savory flavor.",
      rating: 4.5,
      reviews: 432,
      cuisine: ["chinese"],
      priceLevel: 1,
      deliveryFee: 0.99,
      minOrder: 10,
      deliveryTime: "15-25 min",
      distance: "0.5 km",
      tags: ["fast", "budget-friendly", "spicy"],
      features: ["Family Packs", "Lunch Specials"],
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop",
      address: "101 Wok Lane, NYC",
      phone: "(123) 456-7893",
      website: "www.wokroll.com",
      hours: "11:00 AM - 10:00 PM",
      isOpen: true,
      discount: "Free Delivery",
      promoted: false,
    },
    {
      id: 5,
      name: "Taco Fiesta",
      description: "Vibrant Mexican street food. Our tortillas are made fresh daily from locally sourced corn.",
      rating: 4.6,
      reviews: 678,
      cuisine: ["mexican", "street-food"],
      priceLevel: 1,
      deliveryFee: 1.49,
      minOrder: 12,
      deliveryTime: "20-30 min",
      distance: "1.5 km",
      tags: ["authentic", "handmade", "spicy"],
      features: ["Build Your Own Taco", "Margarita Mixes"],
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop",
      address: "202 Taco Blvd, NYC",
      phone: "(123) 456-7894",
      website: "www.tacofiesta.com",
      hours: "10:00 AM - 11:00 PM",
      isOpen: true,
      discount: "Buy 1 Get 1",
      promoted: false,
    },
    {
      id: 6,
      name: "Green Garden",
      description: "Healthy bowls and organic salads. Fast food that makes you feel amazing inside and out.",
      rating: 4.8,
      reviews: 324,
      cuisine: ["vegetarian", "healthy"],
      priceLevel: 2,
      deliveryFee: 2.49,
      minOrder: 20,
      deliveryTime: "25-35 min",
      distance: "2.5 km",
      tags: ["organic", "vegan", "low-cal"],
      features: ["Cold Pressed Juices", "Eco-Packaging"],
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop",
      address: "303 Garden Path, NYC",
      phone: "(123) 456-7895",
      website: "www.greengarden.com",
      hours: "09:00 AM - 09:00 PM",
      isOpen: true,
      discount: "Vegan Special",
      promoted: false,
    }
  ], []);

  // Filter restaurants
  const filteredRestaurants = useMemo(() => {
    let filtered = [...restaurants];
    if (searchTerm) {
      filtered = filtered.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.cuisine.some(c => c.toLowerCase().includes(searchTerm.toLowerCase())) ||
        r.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedCuisine !== 'all') {
      filtered = filtered.filter(r => r.cuisine.includes(selectedCuisine));
    }

    // Sort logic
    if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'deliveryTime') filtered.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
    if (sortBy === 'priceLow') filtered.sort((a, b) => a.priceLevel - b.priceLevel);

    return filtered;
  }, [searchTerm, selectedCuisine, sortBy, restaurants]);

  const paginatedRestaurants = filteredRestaurants.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="relative pt-20 overflow-visible min-vh-100 bg-transparent">
      {/* --- PREMIUM STYLE OVERRIDES --- */}
      <style>{`
        .blinking-cursor { animation: blink 1s infinite; color: #ff6b35; }
        @keyframes blink { 50% { opacity: 0; } }
        
        .glass-card-premium {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .glass-card-premium:hover {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 107, 53, 0.3);
        }

        .btn-premium-orange {
          background: linear-gradient(90deg, #ff6b35, #ff4d00);
          border: none;
          color: black;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
          padding: 1rem 2rem;
          border-radius: 99px;
          position: relative;
          overflow: hidden;
          z-index: 1;
          transition: all 0.4s;
        }

        .btn-premium-orange:hover {
          box-shadow: 0 0 30px rgba(255, 77, 0, 0.5);
          transform: translateY(-3px) scale(1.05);
          color: black;
        }

        .cuisine-pill {
          padding: 0.75rem 1.75rem;
          border-radius: 99px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.05);
          color: white;
          font-weight: 800;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          transition: all 0.4s;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }

        .cuisine-pill.active {
          background: linear-gradient(90deg, #ff6b35, #ff4d00);
          border-color: transparent;
          color: black;
          box-shadow: 0 10px 20px rgba(255, 107, 53, 0.3);
        }

        .cuisine-pill:hover:not(.active) {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255, 107, 53, 0.5);
          color: #ff6b35;
        }

        /* Hide scrollbars but keep functionality */
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        .restaurant-modal .modal-content {
          background: #0a0a0f !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
          border-radius: 3.5rem !important;
          overflow: hidden;
        }

        .floating-badge-restaurant {
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.5rem 1rem;
          border-radius: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }
      `}</style>

      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          style={{ y: y1 }}
          className="absolute top-[10%] left-[-10%] w-[600px] h-[600px] bg-orange-600/5 blur-[150px] rounded-full"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-red-600/5 blur-[120px] rounded-full"
        />
      </div>

      {/* --- HERO SECTION --- */}
      <section className="py-32 relative z-1 overflow-visible">
        <Container>
          <div className="text-center mb-16 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge bg="transparent" className="px-5 py-3 mb-6 rounded-pill border border-orange-500/20 text-orange-500 font-black tracking-widest uppercase d-inline-flex align-items-center gap-2">
                <FaUtensils className="animate-bounce" /> Taste The Difference
              </Badge>

              <h1 className="text-6xl md:text-9xl font-black text-white mb-8 leading-[0.9] tracking-tighter">
                FIND YOUR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-orange-600 drop-shadow-[0_0_30px_rgba(255,107,53,0.4)]">
                  {typingText}
                </span>
                <span className="blinking-cursor">|</span>
              </h1>

              <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                Discover the best local kitchens, Michelin-style experiences, and
                neighborhood favorites all within your reach.
              </p>

              {/* Advanced Search Bar */}
              <div className="glass-card-premium p-3 rounded-[2.5rem] shadow-2xl mx-auto group hover:border-orange-500/50 transition-all duration-500" style={{ maxWidth: '750px' }}>
                <InputGroup size="lg" className="bg-transparent border-0">
                  <InputGroup.Text className="bg-transparent border-0 ps-4">
                    <FaSearch className="text-orange-500 text-2xl" />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search by restaurant or cuisine..."
                    className="bg-transparent border-0 text-white py-4 shadow-none text-lg font-medium placeholder:text-gray-600"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Button className="btn-premium-orange px-8 rounded-[1.75rem] font-black ms-2">
                    EXPLORE
                  </Button>
                </InputGroup>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* --- FILTER BAR --- */}
      <section className="sticky-top py-6 z-40" style={{ top: '76px' }}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-3xl border-y border-white/5 shadow-2xl z-[-1]" />
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 no-scrollbar" style={{ maxWidth: 'calc(100% - 150px)' }}>
              {cuisines.map(cat => (
                <div
                  key={cat.id}
                  className={`cuisine-pill ${selectedCuisine === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedCuisine(cat.id);
                    setPage(1);
                  }}
                >
                  <span className="text-xl">{cat.icon}</span>
                  {cat.name}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 ms-auto">
              <Dropdown align="end">
                <Dropdown.Toggle variant="transparent" className="glass-card-premium px-4 py-2 rounded-2xl border border-white/10 text-white font-black uppercase text-xs tracking-widest flex items-center gap-2">
                  <FaSortAmountDown className="text-orange-500" /> Sort By
                </Dropdown.Toggle>
                <Dropdown.Menu className="bg-black/90 backdrop-blur-3xl border border-white/10 p-2 rounded-2xl shadow-2xl mt-2">
                  <Dropdown.Item onClick={() => setSortBy('rating')} className={`text-gray-300 rounded-xl px-4 py-2 hover:bg-orange-500 hover:text-white ${sortBy === 'rating' ? 'bg-orange-500 text-white' : ''}`}>Top Rated</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSortBy('deliveryTime')} className={`text-gray-300 rounded-xl px-4 py-2 hover:bg-orange-500 hover:text-white ${sortBy === 'deliveryTime' ? 'bg-orange-500 text-white' : ''}`}>Fastest Delivery</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSortBy('priceLow')} className={`text-gray-300 rounded-xl px-4 py-2 hover:bg-orange-500 hover:text-white ${sortBy === 'priceLow' ? 'bg-orange-500 text-white' : ''}`}>Price: Low to High</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>
        </Container>
      </section>

      {/* --- RESTAURANT GRID --- */}
      <section className="py-24 relative z-1 overflow-visible">
        <Container>
          {filteredRestaurants.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-40 glass-card-premium rounded-[4rem]"
            >
              <div className="text-8xl mb-8">🍽️</div>
              <h3 className="text-4xl font-black text-white uppercase mb-4">No Flavors Found</h3>
              <p className="text-gray-500 text-xl mb-10">Try adjusting your filters or search terms.</p>
              <Button className="btn-premium-orange" onClick={() => { setSearchTerm(''); setSelectedCuisine('all'); }}>Clear Filters</Button>
            </motion.div>
          ) : (
            <Row className="g-5">
              {paginatedRestaurants.map((restaurant, idx) => (
                <Col key={restaurant.id} lg={4} md={6}>
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: (idx % 3) * 0.1 }}
                    className="h-100"
                  >
                    <TiltCard className="h-100">
                      <div className="glass-card-premium rounded-[3rem] overflow-hidden flex flex-col h-100 relative group">
                        {/* Image Header */}
                        <div className="relative h-64 overflow-hidden">
                          <img
                            src={restaurant.image}
                            alt={restaurant.name}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                          {/* Promo Badge */}
                          {restaurant.promoted && (
                            <div className="absolute top-5 left-5 z-20">
                              <Badge className="bg-orange-500 text-black font-black px-3 py-2 rounded-xl border-0 shadow-lg tracking-widest text-[10px]">PROMOTED</Badge>
                            </div>
                          )}

                          {/* Distance Badge */}
                          <div className="absolute top-5 right-5 z-20">
                            <div className="floating-badge-restaurant">
                              <FaMapMarkerAlt className="text-orange-500" />
                              <span className="text-white font-black text-[10px]">{restaurant.distance}</span>
                            </div>
                          </div>

                          {/* Rating Overlay */}
                          <div className="absolute bottom-5 left-6 z-20">
                            <div className="flex items-center gap-2 glass-card-premium px-3 py-2 rounded-2xl border-white/20">
                              <FaStar className="text-yellow-500" />
                              <span className="text-white font-black">{restaurant.rating}</span>
                              <span className="text-gray-500 text-[10px] font-bold">({restaurant.reviews} reviews)</span>
                            </div>
                          </div>
                        </div>

                        {/* Info Body */}
                        <div className="p-8 flex-grow flex flex-col">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="text-2xl font-black text-white group-hover:text-orange-500 transition-colors uppercase tracking-tight leading-tight">{restaurant.name}</h3>
                            <div className="text-orange-500 font-black text-xl">{"$".repeat(restaurant.priceLevel)}</div>
                          </div>

                          <p className="text-gray-400 text-sm leading-relaxed mb-8 line-clamp-2">
                            {restaurant.description}
                          </p>

                          <div className="d-flex flex-wrap gap-2 mb-8">
                            {restaurant.cuisine.map(c => (
                              <span key={c} className="text-[10px] items-center gap-1.5 flex font-black text-gray-500 uppercase tracking-widest border border-white/5 rounded-lg px-2 py-1 bg-white/5">
                                <FaUtensilSpoon className="text-orange-500" size={8} /> {c}
                              </span>
                            ))}
                          </div>

                          {/* Quick Stats */}
                          <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="text-center">
                                <div className="text-gray-600 font-bold uppercase text-[9px] mb-1">Time</div>
                                <div className="flex items-center gap-1.5 text-white font-black text-xs">
                                  <FaRegClock className="text-orange-500" /> {restaurant.deliveryTime}
                                </div>
                              </div>
                              <div className="w-px h-6 bg-white/10" />
                              <div className="text-center">
                                <div className="text-gray-600 font-bold uppercase text-[9px] mb-1">Fee</div>
                                <div className="flex items-center gap-1.5 text-white font-black text-xs">
                                  <FaBicycle className="text-orange-500" /> ${restaurant.deliveryFee}
                                </div>
                              </div>
                            </div>

                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => { setSelectedRestaurant(restaurant); setShowRestaurantModal(true); }}
                              className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center text-black shadow-xl shadow-orange-500/20"
                            >
                              <FaChevronRight />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>

      {/* --- RESTAURANT DETAIL MODAL --- */}
      <Modal show={showRestaurantModal} onHide={() => setShowRestaurantModal(false)} size="lg" centered className="restaurant-modal">
        {selectedRestaurant && (
          <div className="relative">
            <div className="relative h-[450px]">
              <img src={selectedRestaurant.image} alt={selectedRestaurant.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/20 to-transparent" />

              {/* Close Button */}
              <button
                onClick={() => setShowRestaurantModal(false)}
                className="absolute top-10 right-10 w-14 h-14 rounded-[1.75rem] glass-card-premium border border-white/20 text-white flex items-center justify-center hover:bg-red-500 hover:border-red-500 transition-all z-50 text-xl"
              >
                <FaTimes />
              </button>

              {/* Header Overlay */}
              <div className="absolute bottom-12 left-12 right-12 z-20">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge className="bg-orange-500 text-black font-black px-4 py-2 rounded-xl border-0 text-xs tracking-widest uppercase">OPEN NOW</Badge>
                  <div className="glass-card-premium px-4 py-2 rounded-xl border border-white/10 text-white font-black text-xs flex items-center gap-2">
                    <FaStar className="text-yellow-500" /> {selectedRestaurant.rating} ({selectedRestaurant.reviews} Reviews)
                  </div>
                </div>
                <h2 className="text-6xl font-black text-white uppercase tracking-tighter mb-2">{selectedRestaurant.name}</h2>
                <p className="text-orange-500 font-black tracking-widest uppercase flex items-center gap-3">
                  <FaMapMarkerAlt /> {selectedRestaurant.address}
                </p>
              </div>
            </div>

            <div className="p-12 -mt-6 relative z-30 bg-[#0a0a0f] rounded-t-[4rem]">
              <Row className="g-5">
                <Col lg={7}>
                  <h4 className="text-lg font-black text-white uppercase tracking-widest mb-4">The Experience</h4>
                  <p className="text-gray-400 text-lg leading-relaxed mb-10">
                    {selectedRestaurant.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {selectedRestaurant.features.map(f => (
                      <div key={f} className="glass-card-premium p-6 rounded-3xl border border-white/5 flex flex-col gap-3">
                        <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500">
                          <FaCheck size={14} />
                        </div>
                        <span className="text-white font-bold uppercase text-xs tracking-widest">{f}</span>
                      </div>
                    ))}
                  </div>
                </Col>

                <Col lg={5}>
                  <div className="glass-card-premium p-10 rounded-[3rem] border border-white/10 h-100">
                    <h4 className="text-lg font-black text-white uppercase tracking-widest mb-8 border-b border-white/5 pb-4">Details</h4>

                    <div className="flex flex-col gap-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl text-orange-500 border border-white/10"><FaPhone /></div>
                        <div>
                          <div className="text-[10px] text-gray-500 font-black uppercase">Phone</div>
                          <div className="text-white font-bold">{selectedRestaurant.phone}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl text-orange-500 border border-white/10"><FaGlobe /></div>
                        <div>
                          <div className="text-[10px] text-gray-500 font-black uppercase">Website</div>
                          <div className="text-white font-bold">{selectedRestaurant.website}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl text-orange-500 border border-white/10"><FaRegClock /></div>
                        <div>
                          <div className="text-[10px] text-gray-500 font-black uppercase">Hours</div>
                          <div className="text-white font-bold">{selectedRestaurant.hours}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-10">
                      {selectedRestaurant.tags.map(t => (
                        <Badge key={t} bg="transparent" className="border border-white/10 text-gray-400 font-bold uppercase tracking-widest text-[8px] px-3 py-2 rounded-lg">#{t}</Badge>
                      ))}
                    </div>
                  </div>
                </Col>
              </Row>

              <div className="mt-12 pt-12 border-t border-white/5 flex flex-wrap gap-4">
                <Button as={Link} to="/menu" className="btn-premium-orange flex-grow py-4 shadow-2xl">
                  VIEW FULL MENU
                </Button>
                <Button variant="outline-light" className="px-10 py-4 rounded-[1.75rem] font-black border-white/10 hover:bg-white/5">
                  <FaDirections className="me-2" /> DIRECTIONS
                </Button>
                <Button variant="outline-light" className="w-14 h-14 rounded-[1.75rem] flex items-center justify-center font-black border-white/10 hover:bg-white/5">
                  <FaShareAlt />
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Spacing for footer */}
      <div className="py-20" />
    </div>
  );
};

export default RestaurantsPage;