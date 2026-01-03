import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Card, Badge, Button, InputGroup, Form } from 'react-bootstrap';
import {
  FaMapMarkerAlt, FaMotorcycle, FaStore, FaCrosshairs,
  FaSearch, FaFilter, FaRoute, FaClock, FaUsers,
  FaArrowLeft, FaFire, FaLeaf, FaUtensils,
  FaStar, FaTruck, FaBolt, FaCompass, FaChevronRight,
  FaSatellite, FaBicycle, FaCheck, FaTimes
} from 'react-icons/fa';

const FaPlus = () => <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z"></path></svg>;
const FaMinus = () => <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M416 208H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z"></path></svg>;
const FaRadar = () => <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M256 32C132.3 32 32 132.3 32 256s100.3 224 224 224 224-100.3 224-224S379.7 32 256 32zm0 400c-97.1 0-176-78.9-176-176s78.9-176 176-176 176 78.9 176 176-78.9 176-176 176zm0-320c-79.4 0-144 64.6-144 144s64.6 144 144 144 144-64.6 144-144-64.6-144-144-144zm0 256c-61.8 0-112-50.2-112-112s50.2-112 112-112 112 50.2 112 112-50.2 112-112 112zm0-192c-44.1 0-80 35.9-80 80s35.9 80 80 80 80-35.9 80-80-35.9-80-80-80zm0 128c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48z"></path></svg>;

const InteractiveMap = () => {
  const [activeMarker, setActiveMarker] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewMode, setViewMode] = useState('restaurants');
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isScanning, setIsScanning] = useState(true);

  // Stats for the "Live" feeling
  const [systemLoad, setSystemLoad] = useState(64);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLoad(prev => Math.min(95, Math.max(40, prev + (Math.random() * 10 - 5))));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const restaurants = useMemo(() => [
    {
      id: 1,
      name: "Neo-Tokyo Sushi",
      type: "Japanese",
      category: "asian",
      x: 35,
      y: 45,
      riders: 4,
      waitTime: 12,
      rating: 4.9,
      deliveryFee: 3.99,
      minOrder: 25,
      tags: ['Sashimi Grade', 'Robotic Kitchen', 'Trending'],
      distance: 0.8,
      status: 'available',
      popularFood: 'Cyber-Roll Platter',
      icon: <FaUtensils />,
      color: '#00f2ff'
    },
    {
      id: 2,
      name: "Gravity Burgers",
      type: "American",
      category: "fast",
      x: 65,
      y: 25,
      riders: 7,
      waitTime: 20,
      rating: 4.7,
      deliveryFee: 1.99,
      minOrder: 10,
      tags: ['No-Drip Tech', 'Voted #1', '24/7'],
      distance: 1.2,
      status: 'busy',
      popularFood: 'The Black Hole Burger',
      icon: <FaBolt />,
      color: '#ff6b35'
    },
    {
      id: 3,
      name: "Green Matrix",
      type: "Vegan",
      category: "vegetarian",
      x: 45,
      y: 75,
      riders: 3,
      waitTime: 15,
      rating: 4.8,
      deliveryFee: 2.49,
      minOrder: 15,
      tags: ['Carbon Neutral', 'Organic Lab', 'Eco'],
      distance: 2.1,
      status: 'available',
      popularFood: 'Plasma Protein Salad',
      icon: <FaLeaf />,
      color: '#39ff14'
    },
    {
      id: 4,
      name: "Pizza Nebula",
      type: "Italian",
      category: "fast",
      x: 75,
      y: 65,
      riders: 5,
      waitTime: 25,
      rating: 4.6,
      deliveryFee: 3.49,
      minOrder: 18,
      tags: ['Wood Fired', 'Zero-G Dough'],
      distance: 3.5,
      status: 'busy',
      popularFood: 'Stardust Pepperoni',
      icon: <FaFire />,
      color: '#ff0055'
    },
  ], []);

  const riders = useMemo(() => [
    { id: 101, x: 38, y: 48, status: 'delivering', speed: 45, battery: 88 },
    { id: 102, x: 62, y: 28, status: 'delivering', speed: 52, battery: 92 },
    { id: 103, x: 42, y: 72, status: 'available', speed: 0, battery: 45 },
    { id: 104, x: 78, y: 62, status: 'delivering', speed: 38, battery: 76 },
    { id: 105, x: 55, y: 55, status: 'delivering', speed: 60, battery: 95 },
  ], []);

  const filteredRestaurants = filter === 'all'
    ? restaurants
    : restaurants.filter(r => r.category === filter);

  const activeRestaurant = restaurants.find(r => r.id === activeMarker);

  return (
    <div className="py-24 relative overflow-visible bg-transparent">
      <style>{`
        .cyber-map-container {
            background: #050505;
            border-radius: 3.5rem;
            border: 1px solid rgba(255, 107, 53, 0.1);
            overflow: hidden;
            box-shadow: 0 50px 100px -20px rgba(0,0,0,0.8);
            position: relative;
        }

        .map-viewport {
            background: radial-gradient(circle at center, #0a0a0f 0%, #000 100%);
            height: 600px;
            position: relative;
            cursor: crosshair;
        }

        .map-grid-layer {
            position: absolute;
            inset: 0;
            background-image: 
                linear-gradient(rgba(255, 107, 53, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 107, 53, 0.05) 1px, transparent 1px);
            background-size: 50px 50px;
            pointer-events: none;
        }

        .radar-sweep {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 200%;
            height: 200%;
            background: conic-gradient(from 0deg, rgba(255, 107, 53, 0.2) 0deg, transparent 90deg);
            transform-origin: center;
            animation: sweep 8s linear infinite;
            pointer-events: none;
        }

        @keyframes sweep {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        .marker-glow {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: #ff6b35;
            box-shadow: 0 0 20px #ff6b35, 0 0 40px #ff6b35;
        }

        .glass-panel-map {
            background: rgba(10, 10, 15, 0.8);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 2rem;
            padding: 1.5rem;
        }

        .btn-map-control {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
        }

        .btn-map-control:hover {
            background: #ff6b35;
            color: black;
            box-shadow: 0 0 20px rgba(255, 107, 53, 0.5);
        }

        .stats-badge-cyber {
            background: rgba(255, 107, 53, 0.1);
            border: 1px solid rgba(255, 107, 53, 0.2);
            padding: 0.5rem 1rem;
            border-radius: 0.75rem;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.7rem;
            color: #ff6b35;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
      `}</style>

      <Container>
        {/* --- HEADER --- */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <Badge bg="transparent" className="px-5 py-3 mb-6 rounded-pill border border-orange-500/20 text-orange-500 font-black tracking-widest uppercase d-inline-flex align-items-center gap-2">
              <FaSatellite className="animate-pulse" /> Live Culinary Link
            </Badge>
            <h2 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase leading-[0.9]">
              TRACK YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-orange-600 drop-shadow-[0_0_30px_rgba(255,107,53,0.4)]">FLAVORS LIVE</span>
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">
              Experience real-time telemetry from every kitchen and delivery unit in the grid.
            </p>
          </motion.div>
        </div>

        <div className="cyber-map-container">
          <Row className="g-0">
            {/* --- MAP VIEWPORT --- */}
            <Col lg={8} className="relative border-end border-white/5">
              <div className="map-viewport">
                {/* Base Pattern */}
                <div className="map-grid-layer" />

                {/* Scanning Effect */}
                {isScanning && <div className="radar-sweep" />}

                {/* Dynamic Elements */}
                <div className="absolute inset-0 z-10 p-10 pointer-events-none">
                  <div className="stats-badge-cyber d-inline-flex align-items-center gap-2 border-orange-500/50">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                    SYSTEM LOAD: {Math.floor(systemLoad)}% • AREA: NEW YORK GRID-7
                  </div>
                </div>

                {/* Control Overlay */}
                <div className="absolute bottom-10 left-10 z-20 flex flex-col gap-3">
                  <button className="btn-map-control" onClick={() => setZoomLevel(prev => Math.min(2, prev + 0.1))}><FaPlus /></button>
                  <button className="btn-map-control" onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.1))}><FaMinus /></button>
                  <button className="btn-map-control" onClick={() => setIsScanning(!isScanning)}><FaRadar /></button>
                </div>

                {/* Map Markers Wrapper */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ scale: zoomLevel }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  {/* Center Point */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                    <div className="relative">
                      <div className="absolute -inset-8 bg-blue-500/10 blur-xl rounded-full" />
                      <FaCrosshairs className="text-blue-500 text-3xl animate-spin-slow" />
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/60 backdrop-blur-md border border-blue-500/30 px-3 py-1 rounded text-[9px] font-black text-blue-400 uppercase tracking-widest">USER_LOC_ESTABLISHED</div>
                    </div>
                  </div>

                  {/* Restaurants */}
                  {filteredRestaurants.map(r => (
                    <motion.div
                      key={r.id}
                      onClick={() => setActiveMarker(activeMarker === r.id ? null : r.id)}
                      className="absolute cursor-pointer z-20 group"
                      style={{ left: `${r.x}%`, top: `${r.y}%` }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.2, zIndex: 100 }}
                    >
                      <div className="relative">
                        {/* Label */}
                        <motion.div
                          className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 backdrop-blur-xl border border-white/10 p-3 rounded-2xl min-w-[150px] pointer-events-none"
                          animate={activeMarker === r.id ? { opacity: 1, scale: 1 } : {}}
                        >
                          <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{r.type}</div>
                          <div className="text-white font-bold mb-2">{r.name}</div>
                          <div className="flex gap-2">
                            <Badge bg="transparent" className="border border-green-500/30 text-green-500 text-[8px]">{r.rating} ★</Badge>
                            <Badge bg="transparent" className="border border-orange-500/30 text-orange-500 text-[8px]">{r.waitTime} MIN</Badge>
                          </div>
                        </motion.div>

                        {/* Futuristic Icon Marker */}
                        <div
                          className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 shadow-2xl ${activeMarker === r.id ? 'bg-orange-500 border-white text-black scale-110 shadow-orange-500/50' : 'bg-black/40 border-white/10 text-white'}`}
                          style={{ borderColor: activeMarker === r.id ? '#fff' : `${r.color}55` }}
                        >
                          <span style={{ color: activeMarker === r.id ? '#000' : r.color }}>{r.icon}</span>

                          {/* Pulse Rings */}
                          <div className="absolute -inset-2 border border-white/5 rounded-2xl animate-ping" />
                        </div>

                        {/* Direction Line Concept */}
                        {activeMarker === r.id && (
                          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none z-[-1]">
                            <circle cx="200" cy="200" r="100" fill="none" stroke="rgba(255,107,53,0.1)" strokeWidth="1" strokeDasharray="5 5" />
                          </svg>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {/* Riders */}
                  {riders.map(rider => (
                    <motion.div
                      key={rider.id}
                      className="absolute z-10 p-1 pointer-events-none"
                      style={{ left: `${rider.x}%`, top: `${rider.y}%` }}
                      animate={{
                        x: [0, Math.random() * 20 - 10, 0],
                        y: [0, Math.random() * 20 - 10, 0]
                      }}
                      transition={{ duration: 10 + Math.random() * 5, repeat: Infinity }}
                    >
                      <div className="relative">
                        <div className={`w-2 h-2 rounded-full ${rider.status === 'delivering' ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-yellow-500 shadow-[0_0_10px_#eab308]'}`} />
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/40 px-1 rounded text-[6px] text-white/40">RD-{rider.id}</div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </Col>

            {/* --- INFO PANEL --- */}
            <Col lg={4} className="bg-black/20 p-8 d-flex flex-column">
              <div className="mb-10">
                <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-8 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 border border-orange-500/20">
                    <FaCompass />
                  </span>
                  DATA ANALYTICS
                </h4>

                <div className="flex flex-col gap-4 mb-10">
                  {['all', 'asian', 'vegetarian', 'fast'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setFilter(cat)}
                      className={`w-full p-4 rounded-2xl border transition-all duration-300 flex justify-between items-center group ${filter === cat ? 'bg-orange-500 border-orange-500 text-black shadow-lg shadow-orange-500/20' : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20'}`}
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">{cat === 'all' ? 'FULL SPECTRUM' : cat}</span>
                      <FaChevronRight className={filter === cat ? 'text-black' : 'text-gray-700 opacity-0 group-hover:opacity-100'} />
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {activeRestaurant ? (
                  <motion.div
                    key={activeMarker}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex-grow flex flex-col"
                  >
                    <div className="glass-panel-map mb-6">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h5 className="text-3xl font-black text-white uppercase mb-1">{activeRestaurant.name}</h5>
                          <p className="text-orange-500 font-bold uppercase tracking-widest text-[10px]">{activeRestaurant.type}</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-black text-white mb-0">{activeRestaurant.rating}</div>
                          <div className="text-[8px] font-black text-gray-600 uppercase">RATING</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-8">
                        <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                          <div className="text-[9px] font-black text-gray-600 uppercase mb-2">TELEMETRY</div>
                          <div className="flex items-center gap-2 text-white font-bold text-xs uppercase">
                            <FaClock className="text-orange-500" /> {activeRestaurant.waitTime} MIN
                          </div>
                        </div>
                        <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                          <div className="text-[9px] font-black text-gray-600 uppercase mb-2">DISTANCE</div>
                          <div className="flex items-center gap-2 text-white font-bold text-xs uppercase">
                            <FaRoute className="text-orange-500" /> {activeRestaurant.distance} KM
                          </div>
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl bg-orange-500/10 border border-orange-500/20 mb-8 d-flex align-items-center gap-4">
                        <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-black text-xl shadow-lg">
                          <FaFire />
                        </div>
                        <div>
                          <div className="text-[9px] font-black text-orange-400 uppercase tracking-widest mb-1">POPULAR MISSION</div>
                          <div className="text-white font-black uppercase text-sm">{activeRestaurant.popularFood}</div>
                        </div>
                      </div>

                      <Button className="w-100 py-4 bg-orange-500 border-0 rounded-2xl font-black text-black uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all">ORDER FROM GRID</Button>
                    </div>

                    <div className="mt-auto pt-6 border-t border-white/5 d-flex justify-content-between align-items-center">
                      <div className="text-gray-600 text-[10px] font-black uppercase tracking-widest">Active Units: {activeRestaurant.riders}</div>
                      <button onClick={() => setActiveMarker(null)} className="text-orange-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">DISCONNECT</button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-full d-flex flex-column align-items-center justify-content-center text-center py-20 border-2 border-dashed border-white/5 rounded-[3rem]">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                      <FaMapMarkerAlt className="text-orange-500 text-3xl animate-bounce" />
                    </div>
                    <h5 className="text-lg font-black text-white uppercase mb-3">Targeting Mode</h5>
                    <p className="text-gray-600 text-xs font-medium px-10">Select a culinary data point on the grid to access telemetry and order protocols.</p>
                  </div>
                )}
              </AnimatePresence>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
};

export default InteractiveMap;