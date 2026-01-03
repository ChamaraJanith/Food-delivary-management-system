import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container, Row, Col, Badge, Button } from 'react-bootstrap';
import {
  FaArrowRight, FaPlayCircle, FaChevronDown, FaQuoteLeft, FaFire
} from 'react-icons/fa';

// --- Immersive 3D Components ---
import ThreeBackground from '../components/ui/ThreeBackground';
import Hero3DScene from '../components/ui/Hero3DScene';
import ModernHero from '../components/ui/ModernHero';

// --- Feature Components (Existing) ---
import CategoryCarousel from '../components/ui/CategoryCarousel';
import TrendingNow from '../components/ui/TrendingNow';
import ChefSpotlight from '../components/ui/ChefSpotlight';
import FoodStory from '../components/ui/FoodStory';
import LiveOrderTracker from '../components/ui/LiveOrderTracker';
import SmartSearch from '../components/ui/SmartSearch';
import InteractiveMap from '../components/ui/InteractiveMap';
import TestimonialCard from '../components/ui/TestimonialCard';

const HomePage = () => {
  // Specific data for Testimonials to look realistic
  const testimonials = [
    {
      name: "Sarah Jenkins",
      location: "New York, NY",
      rating: 5,
      comment: "The 3D menu experience is mind-blowing! I felt like I could touch the burgers. Delivery was faster than expected too.",
      order: "Truffle Burger",
      deliveryTime: "24 min",
      restaurantRating: "4.9",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop"
    },
    {
      name: "Michael Chen",
      location: "San Francisco, CA",
      rating: 5,
      comment: "Finally, a food app that feels premium. The live tracking is super accurate and the food arrived piping hot.",
      order: "Dragon Roll Sushi",
      deliveryTime: "30 min",
      restaurantRating: "5.0",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
    },
    {
      name: "Jessica Alva",
      location: "Chicago, IL",
      rating: 4,
      comment: "Love the chef spotlight feature. Discovered amazing local talent I never knew about!",
      order: "Vegan Buddha Bowl",
      deliveryTime: "18 min",
      restaurantRating: "4.8",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
    }
  ];

  return (
    <div className="flex flex-col relative w-full pt-20 md:pt-0">

      {/* 1. HERO */}
      <ModernHero />

      {/* 2. CATEGORIES (Seamlessly fused with Hero) */}
      <div className="pb-10 pt-0 -mt-20 relative z-20 bg-transparent">
        {/* Decoration */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-900/10 to-transparent pointer-events-none" />
        <CategoryCarousel />
      </div>

      {/* 3. TRENDING (Fused with Categories) */}
      <div className="pb-20 pt-0 -mt-10 relative z-30">
        <TrendingNow />
      </div>

      {/* 4. LIVE TRACKER (Fused with Trending) */}
      <div className="py-10 -mt-10 relative z-10 w-full">
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="w-full relative z-10">
          <LiveOrderTracker />
        </div>
      </div>

      {/* 5. CHEF SPOTLIGHT (Atmospheric Flow) */}
      <div className="py-24 -mt-10 relative overflow-visible z-10">
        {/* Purple Atmosphere */}
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, 30, 0], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 left-[-10%] w-[40vw] h-[40vw] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"
        />
        <Container>
          <ChefSpotlight />
        </Container>
      </div>

      {/* 6. FOOD STORY (Atmospheric Flow) */}
      <div className="py-24 -mt-10 relative z-20 overflow-visible">
        {/* Orange Atmosphere */}
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, -50, 0], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-0 right-[-10%] w-[50vw] h-[50vw] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none"
        />
        <Container>
          <div className="mb-16 flex items-end justify-between pb-8 border-b border-white/5">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-2">Culinary <span className="text-orange-500">Tales</span></h2>
              <p className="text-gray-400">More than just food. It's culture.</p>
            </div>
            <Button variant="outline-light" className="rounded-full px-6 py-2 border-white/20 hover:bg-white hover:text-black transition-all font-bold">Read Blog</Button>
          </div>
          <FoodStory />
        </Container>
      </div>

      {/* 7. TESTIMONIALS (Atmospheric Flow) */}
      <div className="py-32 -mt-10 relative overflow-visible z-10">
        {/* Pink Atmosphere */}
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[60vw] h-[60vw] bg-pink-600/10 blur-[150px] rounded-full pointer-events-none"
        />
        <Container>
          <div className="text-center mb-20 relative z-10">
            <h2 className="text-5xl md:text-7xl font-black mb-4">Community <span className="text-orange-500">Love</span></h2>
            <p className="text-gray-400 text-xl">Join thousands of happy foodies.</p>
          </div>
          <Row className="g-5 relative z-10">
            {testimonials.map((t, i) => (
              <Col md={4} key={i}>
                <motion.div
                  whileHover={{ y: -15, rotate: 1 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="h-full"
                >
                  <TestimonialCard testimonial={t} />
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* 8. MAP & WRAPPER (Integrated into flow) */}
      <div className="relative overflow-visible">
        {/* Subtle Background Glow behind map and CTA */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90vw] h-[600px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none z-0" />

        <div className="h-auto w-full relative z-10 pt-10">
          <InteractiveMap />
        </div>

        <div className="relative left-0 w-full z-20 pb-32 pt-20 -mt-20 bg-transparent text-white pointer-events-none">
          {/* CTA Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[400px] bg-red-600/10 blur-[100px] rounded-full pointer-events-none" />

          <Container className="text-center pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-8xl font-black mb-8 drop-shadow-[0_0_15px_rgba(255,107,53,0.5)]">
                READY TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">FEAST?</span>
              </h2>
              <div className="flex flex-col md:flex-row justify-center gap-6">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,107,53,0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-5 bg-gradient-to-r from-orange-500 to-red-600 text-white font-black rounded-full transition-all shadow-xl text-xl border-0"
                >
                  Download App
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-5 border-2 border-white/30 backdrop-blur-md text-white font-black rounded-full hover:border-white transition-all text-xl"
                >
                  Browse Menu
                </motion.button>
              </div>
            </motion.div>
          </Container>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
