import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaArrowRight, FaFire } from 'react-icons/fa';
import AnimatedCounter from './AnimatedCounter';

const EpicHeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typingText, setTypingText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);

  const texts = ['pizza', 'sushi', 'burger', 'pasta', 'salad'];

  useEffect(() => {
    const timer = setTimeout(() => {
      setTypingText(texts[typingIndex].slice(0, typingText.length + 1));

      if (typingText === texts[typingIndex]) {
        setTimeout(() => {
          setTypingText('');
          setTypingIndex((typingIndex + 1) % texts.length);
        }, 1500);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [typingText, typingIndex]);

  return (
    <div className="position-relative overflow-hidden min-vh-100 d-flex align-items-center">
      {/* Animated Background */}
      {/* Animated Background */}
      <div className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="position-absolute shape-blob opacity-30 blur-3xl"
          style={{ width: '600px', height: '600px', top: '10%', left: '10%' }}
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            rotate: [0, -180, -360]
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="position-absolute shape-blob"
          style={{ width: '400px', height: '400px', bottom: '20%', right: '10%', opacity: 0.1 }}
        />
      </div>

      <div className="container position-relative z-1 py-5">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="d-flex align-items-center gap-2 mb-4">
                <span className="badge bg-danger px-3 py-2 d-flex align-items-center gap-2">
                  <FaFire /> #1 Food Delivery App
                </span>
                <span className="badge glass-effect px-3 py-2">
                  ⭐ 4.8/5 Rating
                </span>
              </div>

              <h1 className="display-1 fw-bold text-white mb-4">
                Craving
                <br />
                <span className="gradient-text-animated typewriter">
                  {typingText}
                </span>
                <span className="blinking-cursor">|</span>
              </h1>

              <p className="lead text-white-50 mb-5">
                We deliver happiness from <span className="fw-bold text-warning">500+ premium restaurants</span>
                straight to your door in <span className="fw-bold text-warning">30 minutes or less</span>.
                Fresh, hot, and ready to enjoy!
              </p>

              {/* Search Bar */}
              <div className="glass-effect rounded-pill p-2 mb-5">
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-0">
                    <FaMapMarkerAlt className="text-warning" />
                  </span>
                  <input
                    type="text"
                    className="form-control bg-transparent border-0 text-white"
                    placeholder="Enter your delivery address..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button className="btn btn-neon rounded-pill px-4">
                    <FaSearch className="me-2" />
                    Find Food
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="row g-4">
                <div className="col-4">
                  <AnimatedCounter end={500} suffix="+" label="Restaurants" />
                </div>
                <div className="col-4">
                  <AnimatedCounter end={50} suffix="k+" label="Happy Customers" />
                </div>
                <div className="col-4">
                  <AnimatedCounter end={30} suffix=" min" label="Avg Delivery" />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="position-relative"
            >
              {/* Floating Food Images */}
              <motion.img
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&auto=format&fit=crop"
                alt="Pizza"
                className="position-absolute rounded-4 shadow-lg border border-3 border-warning"
                style={{ width: '200px', top: '10%', right: '10%', zIndex: 2 }}
              />
              <motion.img
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop"
                alt="Burger"
                className="position-absolute rounded-4 shadow-lg border border-3 border-warning"
                style={{ width: '180px', bottom: '20%', left: '5%', zIndex: 2 }}
              />
              <motion.img
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                src="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&auto=format&fit=crop"
                alt="Sushi"
                className="position-absolute rounded-4 shadow-lg border border-3 border-warning"
                style={{ width: '220px', bottom: '10%', right: '5%', zIndex: 1 }}
              />

              {/* Main Hero Image */}
              <div className="position-relative">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop"
                  alt="Delicious Food"
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ transform: 'perspective(1000px) rotateY(-10deg)' }}
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="position-absolute top-50 start-50 translate-middle"
                  style={{ width: '300px', height: '300px', zIndex: -1 }}
                >
                  <div className="w-100 h-100 border border-warning border-2 rounded-circle opacity-25"></div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4"
      >
        <div className="text-center">
          <small className="text-white-50 d-block mb-2">Scroll to explore</small>
          <FaArrowRight className="text-warning" style={{ transform: 'rotate(90deg)' }} />
        </div>
      </motion.div>
    </div>
  );
};

export default EpicHeroSection;