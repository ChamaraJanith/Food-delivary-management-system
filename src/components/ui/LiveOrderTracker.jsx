import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaArrowRight, FaFire, FaMotorcycle, FaClock, FaCheckCircle, FaBox, FaPhone, FaStar } from 'react-icons/fa';
import { Badge, ProgressBar, Card, Button } from 'react-bootstrap';
import AnimatedCounter from './AnimatedCounter';

const LiveOrderTracker = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typingText, setTypingText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);

  const orderStatuses = ['preparing', 'delivering', 'delivered'];

  useEffect(() => {
    const timer = setTimeout(() => {
      setTypingText(orderStatuses[typingIndex].slice(0, typingText.length + 1));

      if (typingText === orderStatuses[typingIndex]) {
        setTimeout(() => {
          setTypingText('');
          setTypingIndex((typingIndex + 1) % orderStatuses.length);
        }, 1500);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [typingText, typingIndex]);

  const orders = [
    {
      id: 1,
      customer: 'John D.',
      restaurant: 'Pizza Palace',
      status: 'preparing',
      time: '15 min',
      driver: '2 min away',
      orderId: '#ORD-2024-001',
      items: 3,
      totalPrice: '$24.99',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&auto=format&fit=crop'
    },
    {
      id: 2,
      customer: 'Sarah M.',
      restaurant: 'Burger Barn',
      status: 'delivering',
      time: '5 min',
      driver: 'On the way',
      orderId: '#ORD-2024-002',
      items: 2,
      totalPrice: '$18.50',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&auto=format&fit=crop'
    },
    {
      id: 3,
      customer: 'Mike R.',
      restaurant: 'Sushi Zen',
      status: 'delivered',
      time: '0 min',
      driver: 'Completed',
      orderId: '#ORD-2024-003',
      items: 4,
      totalPrice: '$32.75',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&auto=format&fit=crop'
    },
  ];

  const stats = [
    { label: 'Active Deliveries', value: '45', icon: '🏍️' },
    { label: 'Avg Delivery Time', value: '28', suffix: ' min' },
    { label: 'Success Rate', value: '98', suffix: '%' },
  ];

  const getStatusColor = (status) => ({
    preparing: 'warning',
    delivering: 'orange', // Note: I added a custom .btn-orange/bg-orange etc in CSS if needed, but 'warning' is standard.
    delivered: 'success'
  }[status] || 'secondary');

  const getStatusIcon = (status) => ({
    preparing: <FaClock className="me-1" />,
    delivering: <FaMotorcycle className="me-1" />,
    delivered: <FaCheckCircle className="me-1" />
  }[status] || null);

  const getProgressValue = (status) => ({
    preparing: 33,
    delivering: 66,
    delivered: 100
  }[status] || 0);

  return (
    <>
      <style>{`
        body {
          margin: 0;
          padding: 0;
        }

        .blinking-cursor {
          animation: blink 1s infinite;
          font-weight: bold;
          color: #ff6b35;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .btn-neon {
          background: linear-gradient(90deg, #ff6b35, #ffa62e) !important;
          border: none !important;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          color: #000 !important;
          font-weight: bold;
        }

        .btn-neon::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s ease;
        }

        .btn-neon:hover::after {
          left: 100%;
        }

        .gradient-text-animated {
          background: linear-gradient(90deg, #ff6b35, #ffa62e, #ff3366, #ff6b35);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient-shift 3s ease infinite;
        }

        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .hover-lift:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3) !important;
        }

        .card {
          transition: all 0.3s ease;
          background-color: rgba(26, 26, 46, 0.9) !important;
          border-color: #ffa62e !important;
        }

        .card:hover {
          box-shadow: 0 20px 50px rgba(255, 107, 53, 0.3) !important;
        }

        .form-control::placeholder {
          color: rgba(255, 255, 255, 0.6) !important;
        }

        .form-control {
          color: white !important;
          background-color: transparent !important;
          border: none !important;
          caret-color: white !important;
        }

        .form-control:focus {
          color: white !important;
          background-color: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }

        .input-group-text {
          background-color: transparent !important;
          border: none !important;
        }

        .content-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
          width: 100%;
        }

        .shape-blob {
          position: absolute;
          filter: blur(80px);
          border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          z-index: 0;
        }
      `}</style>

      {/* ============= LIVE TRACKING GRID ============= */}
      <div className="content-wrapper position-relative z-1 py-10">
        <div className="row align-items-center mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="badge bg-danger/20 text-danger mb-3 px-3 py-2 rounded-pill border border-danger/20">LIVE ACTIVITY</span>
              <h2 className="display-4 fw-black text-white">Live <span className="text-warning">Order Feed</span></h2>
              <p className="lead text-secondary">Real-time updates from our delivery network</p>
            </motion.div>
          </div>
        </div>


        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-100 border-2 border-warning rounded-4 shadow-lg hover-lift">
                <Card.Img variant="top" src={order.image} style={{ height: '200px', objectFit: 'cover' }} />

                <Card.Body className="p-4">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <h5 className="text-white fw-bold mb-1">{order.customer}</h5>
                      <small className="text-secondary">{order.restaurant}</small>
                    </div>
                    <motion.div
                      animate={{ rotate: order.status === 'delivering' ? 360 : 0 }}
                      transition={{ rotate: { repeat: order.status === 'delivering' ? Infinity : 0, duration: 2 } }}
                    >
                      <Badge
                        bg={getStatusColor(order.status)}
                        className="px-3 py-2"
                        style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}
                      >
                        {getStatusIcon(order.status)}
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </motion.div>
                  </div>

                  <Badge bg="secondary" className="py-1 px-2 mb-3">{order.orderId}</Badge>

                  <div className="glass-effect p-3 rounded-3 mb-3">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <FaBox className="text-warning" size={14} />
                      <small className="text-white"><strong>{order.items}</strong> items</small>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <FaClock className="text-warning" size={14} />
                      <small className="text-white"><strong>ETA:</strong> {order.time}</small>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <small className="text-secondary">Delivery Progress</small>
                      <small className="text-warning fw-bold">{getProgressValue(order.status)}%</small>
                    </div>
                    <ProgressBar
                      now={getProgressValue(order.status)}
                      variant={getStatusColor(order.status)}
                      className="bg-dark bg-opacity-25"
                      animated={order.status === 'delivering'}
                    />
                  </div>

                  <div className="glass-effect p-3 rounded-3 d-flex align-items-center gap-3 mb-3">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <FaMotorcycle className="text-info" size={18} />
                    </motion.div>
                    <div className="flex-grow-1">
                      <small className="text-secondary">Driver</small>
                      <small className="text-info fw-bold d-block">{order.driver}</small>
                    </div>
                  </div>

                  <div className="border-top pt-3 d-flex justify-content-between align-items-center">
                    <div>
                      <small className="text-secondary">Total</small>
                      <h5 className="text-warning fw-bold mb-0">{order.totalPrice}</h5>
                    </div>
                    <Button variant="outline-info" size="sm" className="d-flex align-items-center gap-2">
                      <FaPhone size={12} /> Call
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-4 rounded-4 glass-effect hover-lift"
              >
                <h2 className="text-warning fw-bold mb-2">
                  {stat.value}{stat.suffix}
                </h2>
                <small className="text-secondary">{stat.label}</small>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

    </>
  );
};

export default LiveOrderTracker;
