import { useState } from 'react';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const CategoryCarousel = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = [
    { id: 1, name: 'Pizza', icon: '🍕', count: 156 },
    { id: 2, name: 'Burgers', icon: '🍔', count: 234 },
    { id: 3, name: 'Sushi', icon: '🍣', count: 89 },
    { id: 4, name: 'Pasta', icon: '🍝', count: 167 },
    { id: 5, name: 'Salads', icon: '🥗', count: 98 },
    { id: 6, name: 'Desserts', icon: '🍰', count: 145 },
    { id: 7, name: 'BBQ', icon: '🍖', count: 76 },
    { id: 8, name: 'Vegan', icon: '🌱', count: 123 },
    { id: 9, name: 'Seafood', icon: '🦞', count: 67 },
    { id: 10, name: 'Breakfast', icon: '🍳', count: 189 },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 2,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } }
    ]
  };

  return (
    <div className="pt-10 pb-10 relative overflow-visible text-white font-sans">
      <style>{`
        .gradient-text-cat {
          background: linear-gradient(90deg, #ff6b35, #ff3366, #ff6b35);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient 3s linear infinite;
        }
        
        .glass-card {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }

        .glass-card.active {
            background: rgba(255, 107, 53, 0.1);
            border: 1px solid rgba(255, 107, 53, 0.5);
            box-shadow: 0 0 30px rgba(255, 107, 53, 0.2);
        }

        .shape-blob {
          position: absolute;
          background: linear-gradient(45deg, #ff6b35, #ff3366);
          filter: blur(80px);
          border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
          opacity: 0.15;
          z-index: 0;
        }
      `}</style>

      {/* Animated Blobs - Exact Replica of Hero for Seamless Continuity */}
      <motion.div
        animate={{ x: [0, 50, 0], y: [0, 30, 0], rotate: [0, 90, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="shape-blob"
        style={{ width: '40vw', height: '40vw', top: '-10%', left: '-10%' }}
      />
      <motion.div
        animate={{ x: [0, -50, 0], y: [0, -50, 0], rotate: [0, -90, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="shape-blob"
        style={{ width: '40vw', height: '40vw', bottom: '-10%', right: '-10%', background: 'linear-gradient(45deg, #7928ca, #ff0080)' }}
      />

      {/* Container specifically aligned to match Hero's container-xl */}
      <div className="container-xl position-relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight">
            Explore <br />
            <span className="gradient-text-cat">Categories</span>
          </h2>
          <p className="text-gray-400 text-xl font-light">Curated flavors for every craving</p>
        </div>

        <Slider {...settings} className="category-slider relative z-10 px-4">
          {categories.map((category) => (
            <div key={category.id} className="px-3 py-6">
              <TiltCard
                className={`
                    relative overflow-hidden rounded-[2.5rem] p-8 text-center cursor-pointer transition-all duration-300 group glass-card h-[280px] flex flex-col items-center justify-center
                    ${activeCategory === category.id ? 'active' : 'hover:border-white/20'}
                `}
              >
                <div onClick={() => setActiveCategory(category.id)} className="w-full h-full flex flex-col items-center justify-center">
                  <div
                    style={{ transform: "translateZ(40px)" }}
                    className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300 drop-shadow-2xl"
                  >
                    {category.icon}
                  </div>

                  <h5
                    style={{ transform: "translateZ(30px)" }}
                    className={`text-xl font-bold mb-3 uppercase tracking-wider ${activeCategory === category.id ? 'text-[#ff6b35]' : 'text-white group-hover:text-white'}`}
                  >
                    {category.name}
                  </h5>

                  {/* Active State Pill */}
                  {activeCategory === category.id ? (
                    <div style={{ transform: "translateZ(50px)" }} className="inline-flex px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg items-center gap-1">
                      SELECTED
                    </div>
                  ) : (
                    <p style={{ transform: "translateZ(20px)" }} className="text-white/30 text-xs font-bold tracking-widest group-hover:text-white/60 transition-colors">
                      {category.count} OPTIONS
                    </p>
                  )}
                </div>
              </TiltCard>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default CategoryCarousel;