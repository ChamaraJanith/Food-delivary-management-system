import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaFire, FaChartLine, FaArrowUp, FaSync, FaHashtag, FaClock
} from 'react-icons/fa';
import TiltCard from './TiltCard';

const TrendingNow = ({ data }) => {
  const [activeTab, setActiveTab] = useState('foods');
  const [timeframe, setTimeframe] = useState('today');

  // Fallback data
  const trendingData = data || {
    foods: [
      {
        name: "Artisanal Avocado Toast",
        trend: 96,
        icon: "🥑",
        change: 18,
        description: "Sourdough topped with premium hass avocado and microgreens.",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&auto=format&fit=crop"
      },
      {
        name: "Dragon Sushi",
        trend: 88,
        icon: "🍣",
        change: 8,
        description: "Exquisite flavors from Tokyo's finest chefs.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop"
      },
      {
        name: "Spicy Ramen",
        trend: 85,
        icon: "🍜",
        change: 15,
        description: "Perfect comfort food for chilly evenings.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&auto=format&fit=crop"
      }
    ]
  };

  const displayData = trendingData.foods; // interacting with specific data structure

  return (
    <div className="pb-20 pt-0 relative overflow-visible">

      <style>{`
        .shape-blob {
          position: absolute;
          filter: blur(80px);
          border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          opacity: 0.15;
          z-index: 0;
        }
      `}</style>

      {/* Animated Blobs - Matching Hero/Categories */}
      <motion.div
        animate={{ x: [0, 50, 0], y: [0, 30, 0], rotate: [0, 90, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="shape-blob"
        style={{ width: '40vw', height: '40vw', top: '-10%', left: '-10%', background: 'linear-gradient(45deg, #ff6b35, #ff3366)' }}
      />
      <motion.div
        animate={{ x: [0, -50, 0], y: [0, -50, 0], rotate: [0, -90, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="shape-blob"
        style={{ width: '40vw', height: '40vw', bottom: '-10%', right: '-10%', background: 'linear-gradient(45deg, #7928ca, #ff0080)' }}
      />

      {/* --- HEADER --- */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/20 border border-red-500/50 mb-4 animate-pulse">
          <FaFire className="text-red-500" />
          <span className="text-red-400 text-xs font-black uppercase tracking-widest">Hot Right Now</span>
        </div>
        <h2 className="text-6xl md:text-7xl font-black text-white mb-2 leading-none">
          TRENDING <span className="text-outline text-white/10">NOW</span>
        </h2>
      </div>

      {/* --- CONTROLS --- */}
      <div className="flex justify-center gap-4 mb-16 relative z-10">
        {['Today', 'This Week'].map((label, i) => (
          <button
            key={label}
            onClick={() => setTimeframe(label.toLowerCase())}
            className={`
                    px-6 py-2 rounded-full font-bold text-sm tracking-wider uppercase transition-all
                    ${i === 0 ? 'bg-[#FFC107] text-black shadow-[0_0_20px_rgba(255,193,7,0.4)]' : 'bg-transparent border border-white/20 text-gray-400 hover:border-white hover:text-white'}
                `}
          >
            {label}
          </button>
        ))}
      </div>

      {/* --- GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 max-w-7xl mx-auto relative z-10">
        {displayData.slice(0, 3).map((item, index) => (
          <TiltCard
            key={index}
            className="group card-supiri h-full"
          >
            {/* Image Section */}
            <div className="h-64 relative overflow-hidden rounded-t-xl">
              <div
                style={{ transform: "translateZ(30px)" }}
                className="absolute inset-0 z-10"
              >
                {/* Rank Badge - Like the 'Food App #1' badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E91E63] text-white text-xs font-black uppercase tracking-wider shadow-lg">
                  <FaHashtag /> {index + 1} Trending
                </div>
              </div>

              <img
                src={item.image}
                alt={item.name}
                style={{ transform: "translateZ(20px)" }}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            </div>

            {/* Content Section */}
            <div className="p-6 bg-[#1a1a2e] rounded-b-xl border-x border-b border-white/5 relative">
              <div
                style={{ transform: "translateZ(50px)" }}
                className="relative z-20"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-[#FFC107] transition-colors">{item.name}</h3>
                  <div className="text-2xl">{item.icon}</div>
                </div>

                <p className="text-gray-400 text-sm mb-6 line-clamp-2">{item.description}</p>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1 bg-white/5 rounded-lg p-2 text-center border border-white/5">
                    <span className="block text-[#00E676] font-black text-lg">{item.trend}%</span>
                    <span className="text-[10px] text-gray-500 uppercase font-bold">Pop Score</span>
                  </div>
                  <div className="flex-1 bg-white/5 rounded-lg p-2 text-center border border-white/5">
                    <span className="block text-[#00E5FF] font-black text-lg">+{item.change}%</span>
                    <span className="text-[10px] text-gray-500 uppercase font-bold">Growth</span>
                  </div>
                </div>

                {/* Action Button - Neon Pill style */}
                <button className="w-full py-3 neon-pill neon-pill-cyan flex items-center justify-center gap-2 transform transition-transform hover:scale-105 active:scale-95">
                  View Details <FaArrowUp className="rotate-45" />
                </button>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  );
};

export default TrendingNow;
