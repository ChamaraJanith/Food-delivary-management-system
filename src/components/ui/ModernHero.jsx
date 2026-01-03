import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaArrowRight, FaFire, FaMotorcycle, FaStar, FaClock, FaCheckCircle } from 'react-icons/fa';
import { Badge, Card, Button } from 'react-bootstrap';
import TiltCard from './TiltCard';
import AnimatedCounter from './AnimatedCounter';

const ModernHero = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [typingText, setTypingText] = useState('');
    const [typingIndex, setTypingIndex] = useState(0);

    const heroPhrases = ['Future', 'Cravings', 'Doorstep'];

    useEffect(() => {
        const timer = setTimeout(() => {
            setTypingText(heroPhrases[typingIndex].slice(0, typingText.length + 1));

            if (typingText === heroPhrases[typingIndex]) {
                setTimeout(() => {
                    setTypingText('');
                    setTypingIndex((typingIndex + 1) % heroPhrases.length);
                }, 1500);
            }
        }, 150);

        return () => clearTimeout(timer);
    }, [typingText, typingIndex]);

    // Demo Data for Hero Cards
    const heroCards = [
        {
            id: 1,
            title: "Supreme Pizza",
            restaurant: "Pizza Palace",
            status: "Preparing",
            time: "15 min",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&auto=format&fit=crop",
            color: "warning",
            position: { top: '10%', right: '5%' },
            delay: 0
        },
        {
            id: 2,
            title: "Double Cheeseburger",
            restaurant: "Burger Barn",
            status: "Delivering",
            time: "5 min",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&auto=format&fit=crop",
            color: "warning",
            position: { bottom: '15%', left: '0%' },
            delay: 0.5
        },
        {
            id: 3,
            title: "Dragon Roll",
            restaurant: "Sushi Zen",
            status: "Delivered",
            time: "Now",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&auto=format&fit=crop",
            color: "success",
            position: { bottom: '5%', right: '10%' },
            delay: 1
        }
    ];

    return (
        <div className="position-relative overflow-visible min-vh-100 d-flex align-items-center text-white font-sans">
            <style>{`
        .blinking-cursor {
          animation: blink 1s infinite;
          color: #ff6b35;
        }
        @keyframes blink { 50% { opacity: 0; } }

        .glass-effect {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .btn-neon {
          background: linear-gradient(90deg, #ff6b35, #ffa62e);
          border: none;
          color: #000;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          overflow: hidden;
          transition: all 0.3s;
        }
        .btn-neon:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 20px rgba(255, 107, 53, 0.6);
          color: black;
        }

        .gradient-text-hero {
          background: linear-gradient(90deg, #ff6b35, #ff3366, #ff6b35);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient 3s linear infinite;
        }
        @keyframes gradient { to { background-position: 200% center; } }

        .shape-blob {
          position: absolute;
          background: linear-gradient(45deg, #ff6b35, #ff3366);
          filter: blur(80px);
          border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          opacity: 0.15;
          z-index: 0;
        }
      `}</style>

            {/* Background Blobs */}
            <motion.div
                animate={{ x: [0, 50, 0], y: [0, 30, 0], rotate: [0, 90, 0] }}
                transition={{ duration: 20, repeat: Infinity }}
                className="shape-blob"
                style={{ width: '60vw', height: '60vw', top: '-20%', left: '-10%' }}
            />
            <motion.div
                animate={{ x: [0, -50, 0], y: [0, -50, 0], rotate: [0, -90, 0] }}
                transition={{ duration: 25, repeat: Infinity }}
                className="shape-blob"
                style={{ width: '50vw', height: '50vw', bottom: '-10%', right: '-10%', background: 'linear-gradient(45deg, #7928ca, #ff0080)' }}
            />

            <div className="container-xl position-relative z-10 pt-5">
                <div className="row align-items-center g-5">

                    {/* LEFT CONTENT */}
                    <div className="col-lg-6 mb-5 mb-lg-0">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-full glass-effect mb-4 border border-white/10">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                <span className="text-xs font-bold uppercase tracking-widest text-gray-300">#1 Food Delivery App</span>
                            </div>

                            <h1 className="display-2 fw-black mb-4 leading-tight">
                                Eat The <br />
                                <span className="gradient-text-hero">
                                    {typingText}
                                </span>
                                <span className="blinking-cursor">|</span>
                            </h1>

                            <p className="lead text-gray-400 mb-5 max-w-lg">
                                Monitor <span className="text-warning fw-bold">real-time deliveries</span> from 500+ premium restaurants.
                                Fresh, hot, and delivered in <span className="text-warning fw-bold">30 minutes</span>.
                            </p>

                            {/* Search Bar */}
                            <div className="glass-effect p-2 rounded-pill shadow-2xl max-w-md mb-5">
                                <div className="input-group">
                                    <span className="input-group-text bg-transparent border-0 ps-3">
                                        <FaMapMarkerAlt className="text-warning" />
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control bg-transparent border-0 text-white shadow-none"
                                        placeholder="Enter your street..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        style={{ color: 'white' }}
                                    />
                                    <button className="btn btn-neon rounded-pill px-4 py-2 d-flex align-items-center gap-2">
                                        <FaSearch /> <span className="d-none d-sm-inline">Find Food</span>
                                    </button>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="d-flex gap-5">
                                <div>
                                    <h3 className="fw-bold mb-0 text-white"><AnimatedCounter end={5000} suffix="+" /></h3>
                                    <small className="text-white-50 uppercase tracking-wider text-xs font-bold">Daily Orders</small>
                                </div>
                                <div>
                                    <h3 className="fw-bold mb-0 text-white"><AnimatedCounter end={4.9} decimals={1} /></h3>
                                    <small className="text-white-50 uppercase tracking-wider text-xs font-bold">App Rating</small>
                                </div>
                            </div>

                        </motion.div>
                    </div>

                    {/* RIGHT CONTENT - 3D CARDS */}
                    <div className="col-lg-6 position-relative h-[600px] d-none d-lg-block">
                        {/* Central Circle Decoration */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full z-0" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-white/10 rounded-full z-0" />

                        {heroCards.map((card, i) => (
                            <motion.div
                                key={card.id}
                                className="position-absolute z-10"
                                style={{ ...card.position, width: '260px' }}
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1, y: [0, -15, 0] }}
                                transition={{
                                    scale: { duration: 0.5, delay: card.delay },
                                    y: { duration: 4, repeat: Infinity, delay: card.delay, ease: "easeInOut" }
                                }}
                            >
                                <TiltCard className="h-full">
                                    <div className="glass-effect rounded-2xl overflow-hidden p-0 h-full border-t border-l border-white/20 shadow-2xl relative group">

                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                        {/* Image */}
                                        <div className="h-[140px] relative overflow-hidden">
                                            <img src={card.image} alt={card.title} className="w-full h-full object-cover transform scale-105" />
                                            <div className="absolute inset-0 bg-black/20" />
                                            <Badge bg={card.color} className="absolute bottom-2 right-2 shadow-lg">
                                                {card.status}
                                            </Badge>
                                        </div>

                                        {/* Content */}
                                        <div className="p-3 bg-[#151520]/90">
                                            <h5 className="font-bold text-white mb-0 text-lg">{card.title}</h5>
                                            <small className="text-gray-400 block mb-3">{card.restaurant}</small>

                                            <div className="flex items-center justify-between pt-2 border-t border-white/10">
                                                <div className="flex items-center gap-1 text-xs text-gray-300">
                                                    <FaMotorcycle className="text-warning" />
                                                    <span>{card.time}</span>
                                                </div>
                                                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
                                            </div>
                                        </div>
                                    </div>
                                </TiltCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll Down */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-2 cursor-pointer hover:text-white transition-colors"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <span className="text-[10px] uppercase tracking-[0.3em]">Explore</span>
                <div className="w-[1px] h-8 bg-gradient-to-b from-white/0 via-white to-white/0" />
            </motion.div>

        </div>
    );
};

export default ModernHero;
