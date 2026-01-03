import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaAward, FaFire, FaUtensils, FaInstagram, FaPlayCircle } from 'react-icons/fa';

const ChefSpotlight = () => {
  const chefs = [
    {
      id: 1,
      name: "Marco Rossi",
      title: "Master Italian Chef",
      experience: "15 Yrs",
      rating: 4.9,
      signatureDish: "Truffle Pizza",
      image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400&auto=format&fit=crop",
      awards: ["Michelin Star '23"]
    },
    {
      id: 2,
      name: "Yuki Tanaka",
      title: "Sushi Master",
      experience: "12 Yrs",
      rating: 4.8,
      signatureDish: "Rainbow Platter",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop",
      awards: ["Master Chef '22"]
    },
    {
      id: 3,
      name: "Emma Wilson",
      title: "Vegan Chef",
      experience: "8 Yrs",
      rating: 4.7,
      signatureDish: "Buddha Bowl",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&auto=format&fit=crop",
      awards: ["Best Vegan '23"]
    }
  ];

  return (
    <div className="py-24 relative overflow-hidden">

      {/* Background Blobs */}
      <div className="blob-shape blob-orange w-[700px] h-[700px] top-10 right-[-10%] opacity-20" />

      {/* --- HEADER --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 relative z-10"
      >
        <div className="inline-block px-4 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-4">
          <span className="text-orange-500 font-bold uppercase tracking-widest text-xs">Meet The Masters</span>
        </div>
        <h2 className="text-6xl md:text-7xl font-black text-white mb-6 leading-none">
          CHEF <span className="text-outline text-white/10">SPOTLIGHT</span>
        </h2>
      </motion.div>

      {/* --- CARDS GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 relative z-10">
        {chefs.map((chef, index) => (
          <motion.div
            key={chef.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -15 }}
            className="group h-full"
          >
            <div className="card-supiri h-full flex flex-col p-4 bg-[#1a1a2e]">

              {/* Image Area */}
              <div className="h-72 relative rounded-[1.5rem] overflow-hidden mb-6">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Floating Badges */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-[#FFC107] text-black px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1">
                    <FaAward /> {chef.awards[0]}
                  </span>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 flex flex-col text-center">
                <h3 className="text-3xl font-black text-white mb-1 uppercase italic">{chef.name}</h3>
                <p className="text-orange-500 font-bold text-sm uppercase tracking-widest mb-6">{chef.title}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <FaStar className="text-yellow-500 mx-auto mb-1" />
                    <div className="text-white font-bold text-xl">{chef.rating}</div>
                    <div className="text-gray-500 text-[10px] uppercase font-bold">Rating</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <FaUtensils className="text-blue-500 mx-auto mb-1" />
                    <div className="text-white font-bold text-xl">{chef.experience}</div>
                    <div className="text-gray-500 text-[10px] uppercase font-bold">Exp.</div>
                  </div>
                </div>

                <div className="mt-auto">
                  <button className="w-full py-3 neon-pill neon-pill-yellow flex items-center justify-center gap-2">
                    View Menu <FaPlayCircle />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ChefSpotlight;