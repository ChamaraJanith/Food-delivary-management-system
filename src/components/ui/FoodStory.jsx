import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaLeaf, FaRecycle, FaUsers } from 'react-icons/fa';

const FoodStory = () => {
  const stories = [
    {
      id: 1,
      title: "Farm to Fork",
      description: "Directly from local soil to your plate.",
      icon: "🌱",
      image: "https://images.unsplash.com/photo-1428660386617-8d277e7deaf2?w=400&auto=format&fit=crop",
      impact: "-40% Carbon",
      color: "#00E676"
    },
    {
      id: 2,
      title: "Zero Waste",
      description: "Strict compost and recycle policy.",
      icon: "♻️",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&auto=format&fit=crop",
      impact: "95% Recycled",
      color: "#00E5FF"
    },
    {
      id: 3,
      title: "Community",
      description: "Every meal helps feed a local shelter.",
      icon: "❤️",
      image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&auto=format&fit=crop",
      impact: "500+ Fed",
      color: "#FFC107"
    }
  ];

  return (
    <div className="py-24 relative">

      {/* Background Blobs */}
      <div className="blob-shape blob-purple w-[900px] h-[900px] top-[-20%] left-[-20%] opacity-10" />

      {/* --- HEADER --- */}
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-6xl md:text-8xl font-black text-white mb-4 leading-none">
          THE <span className="text-outline text-white/10">JOURNEY</span>
        </h2>
        <p className="text-xl text-gray-400 font-medium">Sustainability isn't a feature. It's our foundation.</p>
      </div>

      {/* --- CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 relative z-10 mb-24">
        {stories.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -10 }}
            className="group h-full"
          >
            <div className="card-supiri h-full flex flex-col p-4 bg-[#1a1a2e]">

              {/* Image Top */}
              <div className="h-56 relative rounded-[1.5rem] overflow-hidden mb-6">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />

                <div className="absolute top-4 left-4">
                  <span
                    className="px-3 py-1 rounded-full text-black text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1"
                    style={{ backgroundColor: story.color }}
                  >
                    {story.impact}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col px-2">
                <div className="text-5xl mb-4">{story.icon}</div>
                <h3 className="text-3xl font-black text-white mb-2 uppercase break-words">{story.title}</h3>
                <p className="text-gray-400 mb-6 font-medium leading-relaxed">{story.description}</p>

                <div className="mt-auto pt-6 border-t border-white/5">
                  <button className="flex items-center gap-2 text-sm font-black text-white uppercase tracking-wider group-hover:text-[#FFC107] transition-colors">
                    Read Story <FaArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- BIG IMPACT BANNER --- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative px-4"
      >
        <div className="rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden bg-[#111] border border-white/10 group">

          {/* Animated Glow Border Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFC107]/20 via-[#00E5FF]/20 to-[#00E676]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

          <div className="relative z-10">
            <h3 className="text-4xl md:text-6xl font-black mb-16 text-white uppercase italic">
              Collective <span className="text-outline-orange">Impact</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { val: "10K", label: "Trees Planted", color: "#00E676" },
                { val: "50K", label: "Meals Donated", color: "#FFC107" },
                { val: "100%", label: "Electric Fleet", color: "#00E5FF" },
                { val: "ZERO", label: "Plastic Use", color: "#FF3366" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="text-5xl md:text-7xl font-black mb-2 text-white" style={{ textShadow: `0 0 20px ${stat.color}40` }}>
                    {stat.val}
                  </div>
                  <div className="font-black uppercase tracking-widest text-xs px-3 py-1 rounded-full text-black" style={{ backgroundColor: stat.color }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

    </div>
  );
};

export default FoodStory;