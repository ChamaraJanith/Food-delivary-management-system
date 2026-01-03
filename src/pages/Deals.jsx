import { useState, useMemo } from 'react';
import {
  Container, Row, Col, Card, Button, Badge,
  Form, InputGroup, Modal
} from 'react-bootstrap';
import { motion } from 'framer-motion';
import {
  FaSearch, FaStar, FaFire, FaBolt,
  FaHeart, FaClock, FaCopy, FaShareAlt,
  FaCheck, FaTimes, FaUsers, FaRegClock
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const Deals = () => {
  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [page, setPage] = useState(1);
  const [showDetailsModal, setShowDetailsModal] = useState(null);
  const itemsPerPage = 9;

  // Deal categories
  const categories = [
    { id: 'all', name: 'All Deals', icon: '🔥', count: 156 },
    { id: 'electronics', name: 'Electronics', icon: '💻', count: 34 },
    { id: 'fashion', name: 'Fashion', icon: '👗', count: 28 },
    { id: 'food', name: 'Food & Drinks', icon: '🍔', count: 38 },
  ];

  // Sample deals data
  const deals = useMemo(() => [
    {
      id: 1,
      title: "Summer Flash Sale",
      description: "Up to 50% off on all electronics. Limited time offer on selected items including smartphones, laptops, and accessories.",
      discount: "50% OFF",
      code: "SUMMER50",
      expiry: "2024-08-31",
      category: "electronics",
      icon: "🔥",
      store: "TechHub",
      usage: "243/500",
      conditions: ["Valid on orders above $49", "Cannot combine with other offers"],
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Premium Fashion Discount",
      description: "Get 30% off on premium fashion brands. Perfect for your summer wardrobe refresh.",
      discount: "30% OFF",
      code: "FASHION30",
      expiry: "2024-09-15",
      category: "fashion",
      icon: "👑",
      store: "StyleMart",
      usage: "189/1000",
      conditions: ["Minimum purchase $75", "Valid on selected brands"],
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Gourmet Food Festival",
      description: "Indulge in premium food and drinks with 25% off across all restaurants.",
      discount: "25% OFF",
      code: "FOODIE25",
      expiry: "2024-08-25",
      category: "food",
      icon: "🍽️",
      store: "FoodNetwork",
      usage: "432/800",
      conditions: ["Valid for dine-in only", "Alcohol excluded"],
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&auto=format&fit=crop"
    }
  ], []);

  // Filter deals
  const filteredDeals = useMemo(() => {
    let filtered = [...deals];
    if (searchTerm) {
      filtered = filtered.filter(d =>
        d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.store.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(d => d.category === selectedCategory);
    }
    return filtered;
  }, [searchTerm, selectedCategory, deals]);

  const totalPages = Math.ceil(filteredDeals.length / itemsPerPage);
  const paginatedDeals = filteredDeals.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="relative pt-20 overflow-visible">
      {/* Decorative Atmospheric Blobs */}
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute top-[15%] right-[-10%] w-[550px] h-[550px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -70, 0], y: [0, 100, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[25%] left-[-5%] w-[480px] h-[480px] bg-red-600/5 blur-[100px] rounded-full pointer-events-none"
      />

      {/* Hero Section */}
      <section className="py-20 relative overflow-visible mt-10">
        <Container>
          <div className="text-center mb-16 relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <Badge bg="transparent" className="px-4 py-2 mb-4 rounded-pill border border-orange-500/30 text-orange-500 font-bold uppercase tracking-widest flex-inline items-center gap-2">
                <FaBolt className="text-orange-500" /> Flash Deals Active
              </Badge>
              <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight">
                Premium <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600 drop-shadow-[0_0_15px_rgba(255,107,53,0.3)]">
                  Savings & Rewards
                </span>
              </h1>
              <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">Exclusive discounts from your favorite partners. Save big on every order.</p>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-3 shadow-2xl mx-auto group hover:border-orange-500/50 transition-all duration-500" style={{ maxWidth: '700px' }}>
                <InputGroup size="lg">
                  <InputGroup.Text className="bg-transparent border-0 ps-4"><FaSearch className="text-orange-500" /></InputGroup.Text>
                  <Form.Control
                    type="text" placeholder="Search for coupons or stores..."
                    className="bg-transparent border-0 text-white py-3 shadow-none"
                    value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Button className="bg-gradient-to-r from-orange-500 to-red-600 border-0 rounded-2xl px-6 font-bold">Find Deals</Button>
                </InputGroup>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Category Selection */}
      <section className="py-10">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {categories.map((cat) => (
              <motion.button
                key={cat.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className={`flex flex-col items-center justify-center p-6 rounded-[2rem] border min-w-[140px] transition-all duration-300 ${selectedCategory === cat.id ? 'bg-orange-500/10 border-orange-500' : 'bg-white/5 border-white/10'}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span className="text-4xl mb-3">{cat.icon}</span>
                <span className={`font-black uppercase tracking-widest text-[10px] ${selectedCategory === cat.id ? 'text-orange-500' : 'text-gray-400'}`}>{cat.name}</span>
              </motion.button>
            ))}
          </div>
        </Container>
      </section>

      {/* Deals Grid */}
      <section className="py-24">
        <Container>
          <Row className="g-5">
            {paginatedDeals.map((deal, idx) => (
              <Col key={deal.id} lg={4} md={6}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -10 }} className="group">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl hover:border-orange-500/50 transition-all duration-500 h-100 flex flex-col relative">
                    <div className="absolute top-6 left-6 z-20">
                      <div className="bg-orange-500 text-white font-black px-4 py-2 rounded-xl text-lg uppercase skew-x-[-10deg]">{deal.discount}</div>
                    </div>
                    <div className="relative h-60 overflow-hidden">
                      <img src={deal.image} alt={deal.title} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 opacity-60" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                      <div className="absolute bottom-5 left-5">
                        <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                          <span className="text-white font-black uppercase text-xs">{deal.store}</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-8 flex-grow flex flex-col">
                      <h3 className="text-2xl font-black text-white group-hover:text-orange-500 transition-colors uppercase mb-3">{deal.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">{deal.description}</p>
                      <div className="mt-auto">
                        <div className="bg-black/40 border border-white/10 p-4 rounded-2xl flex items-center justify-between mb-4">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-gray-600 font-bold uppercase mb-1">Promo Code</span>
                            <span className="text-white font-black tracking-widest text-lg">{deal.code}</span>
                          </div>
                          <Button variant="transparent" className="text-orange-500 p-2 border border-white/10 rounded-xl" onClick={() => { navigator.clipboard.writeText(deal.code); toast.success('Code copied!'); }}><FaCopy /></Button>
                        </div>
                        <Button className="w-100 bg-white/5 border border-white/10 text-white py-4 rounded-2xl font-black uppercase hover:bg-orange-500" onClick={() => setShowDetailsModal(deal)}>Details</Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Detail Modal */}
      <Modal show={!!showDetailsModal} onHide={() => setShowDetailsModal(null)} size="lg" centered contentClassName="bg-[#0a0a0f] border border-white/10 rounded-[3rem] overflow-hidden">
        {showDetailsModal && (
          <div className="relative">
            <div className="relative h-80">
              <img src={showDetailsModal.image} alt={showDetailsModal.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent" />
              <button className="absolute top-8 right-8 w-12 h-12 rounded-2xl bg-black/50 backdrop-blur-xl border border-white/10 text-white d-flex align-items-center justify-center" onClick={() => setShowDetailsModal(null)}><FaTimes /></button>
            </div>
            <div className="p-10 -mt-10 relative z-10">
              <h2 className="text-4xl font-black text-white mb-2 uppercase">{showDetailsModal.title}</h2>
              <p className="text-orange-500 font-bold uppercase mb-6">{showDetailsModal.store} • {showDetailsModal.discount}</p>
              <p className="text-gray-400 text-xl leading-relaxed mb-8">{showDetailsModal.description}</p>
              <div className="bg-black/40 border border-white/10 rounded-3xl p-4 flex items-center justify-between">
                <div className="ps-4">
                  <span className="text-[10px] text-gray-600 font-black uppercase">Promo Code</span>
                  <div className="text-white text-3xl font-black tracking-widest">{showDetailsModal.code}</div>
                </div>
                <Button className="bg-orange-500 border-0 rounded-2xl px-6 py-4 font-black" onClick={() => { navigator.clipboard.writeText(showDetailsModal.code); toast.success('Copied!'); }}>COPY</Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Deals;