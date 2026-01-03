import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Button, Card, Badge, Accordion } from 'react-bootstrap';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  FaHeart,
  FaUsers,
  FaMotorcycle,
  FaStar,
  FaAward,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaLeaf,
  FaSeedling,
  FaTruck,
  FaHandHoldingHeart,
  FaFire,
  FaRocket,
  FaGlobe,
  FaChevronRight,
  FaCheck,
  FaLightbulb,
  FaUtensils,
  FaUserFriends,
  FaShippingFast
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import TiltCard from '../components/ui/TiltCard';

const AboutPage = () => {
  const [typingText, setTypingText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);
  const phrases = ['Culinary Excellence', 'Future of Food', 'Your Daily Hunger'];
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTypingText(phrases[typingIndex].slice(0, typingText.length + 1));

      if (typingText === phrases[typingIndex]) {
        setTimeout(() => {
          setTypingText('');
          setTypingIndex((typingIndex + 1) % phrases.length);
        }, 1500);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [typingText, typingIndex]);

  const stats = [
    { icon: <FaUsers />, value: 500, suffix: 'K+', label: 'Happy Customers', color: 'orange' },
    { icon: <FaMotorcycle />, value: 50, suffix: 'K+', label: 'Monthly Deliveries', color: 'red' },
    { icon: <FaStar />, value: 4.8, suffix: '/5', label: 'Average Rating', color: 'yellow' },
    { icon: <FaMapMarkerAlt />, value: 100, suffix: '+', label: 'Cities Covered', color: 'orange' },
  ];

  const teamMembers = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&auto=format&fit=crop',
      bio: 'Former Michelin-star chef with a vision to merge tech with tastes.',
      specialty: 'Visionary'
    },
    {
      name: 'Marcus Johnson',
      role: 'Logistics Head',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop',
      bio: 'Streamlining delivery networks with military-grade precision.',
      specialty: 'Strategy'
    },
    {
      name: 'Priya Sharma',
      role: 'Tech Director',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop',
      bio: 'Pioneering AI-driven flavor recommendations and route optimization.',
      specialty: 'Tech'
    },
    {
      name: 'David Kim',
      role: 'Culinary VP',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop',
      bio: 'Ensuring every partner restaurant meets our rigorous taste standards.',
      specialty: 'Taste'
    },
  ];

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
          transform: translateY(-10px);
        }

        .btn-premium-orange {
          background: linear-gradient(90deg, #ff6b35, #ff4d00);
          border: none;
          color: black;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
          padding: 1rem 2.5rem;
          border-radius: 99px;
          position: relative;
          overflow: hidden;
          z-index: 1;
          transition: all 0.4s;
        }

        .btn-premium-orange::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          transition: 0.5s;
          z-index: -1;
        }

        .btn-premium-orange:hover::before {
          left: 100%;
        }

        .btn-premium-orange:hover {
          box-shadow: 0 0 30px rgba(255, 77, 0, 0.5);
          transform: scale(1.05);
        }

        .text-outline-premium {
          -webkit-text-stroke: 1px rgba(255,255,255,0.1);
          color: transparent;
          font-family: 'Arial Black', sans-serif;
        }

        .custom-accordion .accordion-item {
          background: rgba(255,255,255,0.02) !important;
          border: 1px solid rgba(255,255,255,0.05) !important;
          border-radius: 2rem !important;
          margin-bottom: 1.5rem;
          overflow: hidden;
          transition: all 0.3s;
        }

        .custom-accordion .accordion-button {
          background: transparent !important;
          color: white !important;
          font-weight: 800;
          padding: 1.5rem 2rem;
          box-shadow: none !important;
        }

        .custom-accordion .accordion-button:not(.collapsed) {
          color: #ff6b35 !important;
          background: rgba(255, 107, 53, 0.05) !important;
        }

        .custom-accordion .accordion-button::after {
          filter: invert(1);
        }

        .floating-badge {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.75rem 1.5rem;
          border-radius: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }

        .timeline-path {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 4px;
          background: linear-gradient(to bottom, transparent, #ff6b35, #ff4d00, transparent);
          transform: translateX(-50%);
          opacity: 0.3;
        }
      `}</style>

      {/* --- ATMOSPHERIC BLOBS (Softened to show global background) --- */}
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

      {/* --- HERO SECTION: THE VISION --- */}
      <section className="min-vh-100 d-flex align-items-center relative z-1 py-32 overflow-hidden">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={7}>
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <Badge bg="transparent" className="px-5 py-3 mb-4 rounded-pill border border-orange-500/20 text-orange-500 font-black tracking-widest uppercase d-inline-flex align-items-center gap-2">
                    <span className="w-3 h-3 bg-orange-500 rounded-full animate-ping" />
                    Our Global Mission
                  </Badge>
                </motion.div>

                <h1 className="text-7xl md:text-9xl font-black text-white mb-8 leading-[0.9]">
                  THE TEAM <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-orange-600 drop-shadow-[0_0_30px_rgba(255,107,53,0.4)]">
                    {typingText}
                  </span>
                  <span className="blinking-cursor">|</span>
                </h1>

                <p className="lead text-gray-400 mb-12 max-w-2xl text-xl leading-relaxed">
                  We don't just deliver food. We deliver <span className="text-white font-bold">moments of joy</span>.
                  By blending cutting-edge AI logistics with a relentless passion for culinary quality, we've
                  redefined the distance between your hunger and your home.
                </p>

                <div className="d-flex flex-wrap gap-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button as={Link} to="/menu" className="btn-premium-orange shadow-2xl">
                      TASTE THE FUTURE
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline-light" className="px-5 py-3 rounded-pill font-black border-white/10 hover:bg-white/5 transition-all tracking-wider">
                      OUR PARTNERS
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </Col>

            <Col lg={5} className="position-relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              >
                <div className="relative group">
                  {/* Decorative 3D Effect Layers */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-orange-600 to-red-600 rounded-[4rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />

                  <TiltCard>
                    <div className="relative z-10 p-2 glass-card-premium rounded-[4rem] overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop"
                        alt="Culinary Mastery"
                        className="w-full h-[600px] object-cover rounded-[3.5rem] transform group-hover:scale-110 transition-transform duration-1000"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                      {/* Floating Content in 3D Card */}
                      <div className="absolute bottom-10 left-10 right-10">
                        <h4 className="text-3xl font-black text-white mb-2 uppercase">Fresh Perfection</h4>
                        <p className="text-gray-300 mb-0 font-medium">Crafted with passion, delivered with pride.</p>
                      </div>
                    </div>
                  </TiltCard>

                  {/* Detached Floating Elements */}
                  <motion.div
                    animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -top-10 -right-10 z-20 floating-badge"
                  >
                    <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                      <FaAward className="text-white" />
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-500 font-black uppercase">Excellence</div>
                      <div className="text-white font-black">TOP RATED '24</div>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    className="absolute -bottom-10 -left-10 z-20 floating-badge backdrop-blur-3xl"
                  >
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center shadow-lg">
                      <FaLeaf className="text-white" />
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-500 font-black uppercase">Sustainable</div>
                      <div className="text-white font-black">100% ECO PKG</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- STATS SECTION: DATA-DRIVEN TRUTH --- */}
      <section className="py-20 relative z-1">
        <Container>
          <div className="glass-card-premium rounded-[4rem] p-10 md:p-20 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <FaGlobe className="text-[300px] text-white" />
            </div>

            <Row className="g-5 text-center">
              {stats.map((stat, idx) => (
                <Col key={idx} md={3} sm={6}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className={`text-5xl text-orange-500 mb-6 mx-auto w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center`}>
                      {stat.icon}
                    </div>
                    <div className="d-flex justify-content-center align-items-baseline mb-2">
                      <h3 className="text-6xl font-black text-white mb-0">
                        <AnimatedCounter end={stat.value} duration={2} decimals={stat.value % 1 !== 0 ? 1 : 0} />
                      </h3>
                      <span className="text-3xl font-black text-orange-500 ms-1">{stat.suffix}</span>
                    </div>
                    <p className="text-gray-500 font-black uppercase tracking-widest text-xs">{stat.label}</p>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </div>
        </Container>
      </section>

      {/* --- CORE PILLARS: THE BENTO GRID --- */}
      <section className="py-32 relative z-1">
        <Container>
          <div className="text-center mb-24">
            <Badge className="bg-orange-600/10 text-orange-500 px-4 py-2 border border-orange-500/20 mb-4 rounded-pill font-black uppercase tracking-widest">WHY FoodExpress?</Badge>
            <h2 className="text-6xl md:text-8xl font-black text-white mb-4 uppercase tracking-tighter">OUR SECRET <span className="text-orange-500">INGREDIENTS</span></h2>
            <p className="text-gray-500 font-bold tracking-widest uppercase">The pillars that define our DNA</p>
          </div>

          <Row className="g-4">
            <Col lg={4}>
              <TiltCard className="h-100">
                <div className="glass-card-premium p-10 rounded-[3rem] h-100 flex flex-col">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-3xl text-blue-500 mb-8 border border-blue-500/20">
                    <FaLightbulb />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-4 uppercase">AI DRIVEN</h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-0">
                    Our proprietary "TastePulse" algorithms predict traffic patterns and kitchen prep times down to the second, ensuring your food always arrives in its prime state.
                  </p>
                </div>
              </TiltCard>
            </Col>

            <Col lg={8}>
              <Row className="g-4 h-100">
                <Col md={6}>
                  <TiltCard className="h-100">
                    <div className="glass-card-premium p-10 rounded-[3rem] h-100 flex flex-col">
                      <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-3xl text-green-500 mb-6 border border-green-500/20">
                        <FaLeaf />
                      </div>
                      <h3 className="text-2xl font-black text-white mb-3 uppercase">ECO LOGISTICS</h3>
                      <p className="text-gray-500 mb-0">
                        From electric bike fleets to 100% compostable packaging, we minimize our footprint while maximizing your satisfaction.
                      </p>
                    </div>
                  </TiltCard>
                </Col>

                <Col md={6}>
                  <TiltCard className="h-100">
                    <div className="glass-card-premium p-10 rounded-[3rem] h-100 flex flex-col">
                      <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center text-3xl text-orange-500 mb-6 border border-orange-500/20">
                        <FaUtensils />
                      </div>
                      <h3 className="text-2xl font-black text-white mb-3 uppercase">CHEF CURATED</h3>
                      <p className="text-gray-500 mb-0">
                        Every restaurant on our platform is hand-picked. We don't just list anyone—we list the best flavors in your city.
                      </p>
                    </div>
                  </TiltCard>
                </Col>

                <Col md={12}>
                  <TiltCard>
                    <div className="glass-card-premium p-10 rounded-[3rem] overflow-hidden relative">
                      <div className="absolute right-[-50px] top-[-50px] opacity-10">
                        <FaShippingFast className="text-[200px] text-white" />
                      </div>
                      <div className="row align-items-center">
                        <Col md={8}>
                          <h3 className="text-4xl font-black text-white mb-3 uppercase">ULTRA-FAST INFRASTRUCTURE</h3>
                          <p className="text-gray-400 text-lg mb-0 leading-relaxed">
                            Our global hub network ensures that delivery riders are always within a 2-mile radius of our partner restaurants, cutting wait times by 45%.
                          </p>
                        </Col>
                        <Col md={4} className="text-md-end mt-4 mt-md-0">
                          <div className="text-6xl font-black text-orange-500">-45%</div>
                          <div className="text-xs font-black text-gray-500 uppercase tracking-widest">Reduced Wait Time</div>
                        </Col>
                      </div>
                    </div>
                  </TiltCard>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- THE TEAM: MEET THE ARCHITECTS --- */}
      <section className="py-32 relative z-1 overflow-hidden bg-white/1 bg-opacity-5">
        <Container>
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black text-white mb-4 uppercase tracking-tighter">MEET THE <br /><span className="text-orange-500">DREAMERS</span></h2>
            <p className="text-gray-500 font-black uppercase tracking-[0.4em] text-xs">The minds behind the magic</p>
          </div>

          <Row className="g-5">
            {teamMembers.map((member, idx) => (
              <Col key={idx} lg={3} md={6}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <TiltCard>
                    <div className="glass-card-premium p-4 rounded-[3rem] border border-white/5 group h-100 flex flex-col">
                      <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] mb-6">
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                        <div className="absolute inset-x-4 bottom-4 glass-card-premium p-4 rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                          <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">{member.specialty} Specialist</span>
                        </div>
                      </div>
                      <div className="px-4 pb-4 flex-grow flex flex-col">
                        <h4 className="text-2xl font-black text-white mb-1 uppercase tracking-tight">{member.name}</h4>
                        <p className="text-orange-500 font-bold uppercase tracking-widest text-[10px] mb-4">{member.role}</p>
                        <p className="text-gray-500 text-sm leading-relaxed mb-0">{member.bio}</p>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- FAQ SECTION: TRANSPARENT TRUTH --- */}
      <section className="py-32 relative z-1">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="text-center mb-20">
                <h2 className="text-5xl font-black text-white mb-4 uppercase">FREQUENT <span className="text-orange-500">QUESTIONS</span></h2>
                <p className="text-gray-500 font-black uppercase tracking-widest">Nothing to hide, everything to share</p>
              </div>

              <Accordion className="custom-accordion">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>IS FoodExpress AVAILABLE GLOBALLY?</Accordion.Header>
                  <Accordion.Body className="text-gray-400">
                    Currently, we operate in over 150 major cities across North America, Europe, and Asia. We are expanding rapidly with a goal to reach 500 cities by the end of 2025.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>HOW DO YOU ENSURE FOOD FRESHNESS?</Accordion.Header>
                  <Accordion.Body className="text-gray-400">
                    We use patented "SmartHeat" thermal sensors inside our delivery bags that communicate with the rider's app, ensuring the temperature remains optimal throughout the journey.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>CAN I PARTNER MY RESTAURANT WITH YOU?</Accordion.Header>
                  <Accordion.Body className="text-gray-400">
                    Absolutely! We're always looking for quality-focused partners. Visit our "For Partners" page to start the vetting process—we'll have someone visit your kitchen within 48 hours.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                  <Accordion.Header>WHAT IS THE SUBSCRIPTION MODEL?</Accordion.Header>
                  <Accordion.Body className="text-gray-400">
                    Our "FoodExpress Gold" subscription offers unlimited free delivery, exclusive 24/7 priority support, and access to "Limited Drop" menus from top celebrity chefs.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- CTA SECTION: THE FINAL PUSH --- */}
      <section className="py-32 relative z-1 overflow-hidden">
        <Container>
          <div className="glass-card-premium rounded-[5rem] p-10 md:p-32 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20 opacity-30" />
            <div className="relative z-10">
              <h2 className="text-6xl md:text-8xl font-black text-white mb-8 uppercase tracking-tighter">
                READY TO JOIN <br />THE <span className="text-orange-500">REVOLUTION?</span>
              </h2>
              <p className="text-gray-400 text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
                Experience the peak of culinary convenience. Sign up today and get your first 3 deliveries on the house!
              </p>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button as={Link} to="/signup" className="btn-premium-orange shadow-2xl">
                  CREATE ACCOUNT NOW
                </Button>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* Footer Space Adjustment */}
      <div className="py-10" />
    </div>
  );
};

export default AboutPage;