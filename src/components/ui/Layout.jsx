import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import {
  FaHome, FaUtensils, FaStore, FaGift, FaInfoCircle,
  FaSearch, FaShoppingCart, FaUser, FaBars, FaTimes,
  FaMotorcycle, FaChevronDown, FaSignOutAlt, FaCrown, FaChartLine
} from 'react-icons/fa';
import { FaGooglePlay, FaApple } from 'react-icons/fa6';
import { useCart } from '../../context/CartContext';
import CartDrawer from './CartDrawer';

import ThreeBackground from './ThreeBackground';

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, toggleCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home', icon: <FaHome /> },
    { path: '/menu', label: 'Menu', icon: <FaUtensils /> },
    { path: '/restaurants', label: 'Restaurants', icon: <FaStore /> },
    { path: '/deals', label: 'Deals', icon: <FaGift />, badge: 'HOT' },
    { path: '/about', label: 'About', icon: <FaInfoCircle /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      if (token && user) {
        try {
          setUserData(JSON.parse(user));
          setIsAuthenticated(true);
        } catch (e) {
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUserData(null);
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500 selection:text-white flex flex-col font-sans relative overflow-x-hidden">
      {/* Global Backgrounds */}
      <div className="fixed inset-0 z-0">
        <ThreeBackground />
      </div>
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none z-0" />

      {/* Conditional Header/Navbar */}
      {!location.pathname.startsWith('/admin') && (
        <nav
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#1a1a2e]/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
            }`}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 group decoration-transparent">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-tr from-orange-500 to-yellow-500 rounded-full flex items-center justify-center text-xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
                    🍔
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[#1a1a2e]"></div>
                </div>
                <div className="hidden sm:block">
                  <span className="text-2xl font-bold text-white tracking-tight">Food<span className="text-orange-500">Express</span></span>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-1 bg-white/5 backdrop-blur-sm px-2 py-1.5 rounded-full border border-white/10">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`relative px-4 py-2 rounded-full flex items-center gap-2 transition-all duration-300 no-underline ${isActive ? 'text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="nav-pill"
                          className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-500 rounded-full shadow-lg"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10 text-lg">{link.icon}</span>
                      <span className="relative z-10 font-medium text-sm">{link.label}</span>
                      {link.badge && (
                        <span className="relative z-10 text-[10px] font-bold bg-red-500 text-white px-1.5 py-0.5 rounded ml-1 animate-pulse">
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-3 md:gap-4">
                <button
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors border border-white/10"
                  onClick={() => toast('Search feature coming soon!')}
                >
                  <FaSearch />
                </button>

                <div className="relative">
                  <button
                    className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors border border-white/10"
                    onClick={toggleCart}
                  >
                    <FaShoppingCart />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-[#1a1a2e]">
                        {cartCount}
                      </span>
                    )}
                  </button>
                </div>

                {/* User Menu */}
                <div className="relative">
                  <div className="relative">
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className={`flex items-center gap-2 border px-3 py-1.5 rounded-full transition-colors ${isAuthenticated
                        ? 'bg-white/5 hover:bg-white/10 border-white/10'
                        : 'bg-gradient-to-r from-orange-600 to-orange-500 border-transparent shadow-lg shadow-orange-500/20'
                        }`}
                    >
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${isAuthenticated
                        ? 'bg-gradient-to-br from-orange-400 to-red-500 text-white'
                        : 'bg-white text-orange-500'
                        }`}>
                        {isAuthenticated ? (userData?.avatar || <FaUser />) : <FaUser />}
                      </div>
                      <span className="hidden md:block text-white text-sm font-medium max-w-[100px] truncate">
                        {isAuthenticated
                          ? ((userData?.isAdmin || userData?.role === 'admin') ? 'Admin' : userData?.firstName)
                          : 'Account'}
                      </span>
                      {(userData?.isAdmin || userData?.role === 'admin') && (
                        <span className="hidden md:block">
                          <FaCrown className="text-yellow-400 text-xs" />
                        </span>
                      )}
                      <FaChevronDown className={`text-white text-xs transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {showUserMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 top-full mt-2 w-64 bg-[#1a1a2e] border border-white/10 rounded-2xl shadow-xl overflow-hidden backdrop-blur-xl z-50"
                        >
                          {isAuthenticated ? (
                            <>
                              <div className="p-4 border-b border-white/5 text-center bg-white/5">
                                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-2xl text-white font-bold mx-auto mb-3 shadow-inner">
                                  {userData?.avatar || <FaUser />}
                                </div>
                                <h4 className="text-white font-bold">{userData?.firstName} {userData?.lastName}</h4>
                                <p className="text-gray-400 text-sm">{userData?.email}</p>
                              </div>
                              <div className="p-2 flex flex-col gap-1">
                                <Link to="/profile" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors no-underline">
                                  <FaUser className="text-orange-500" /> Profile
                                </Link>
                                <Link to="/orders" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors no-underline">
                                  <FaMotorcycle className="text-green-500" /> My Orders
                                </Link>
                                <Link to="/premium" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors no-underline">
                                  <FaCrown className="text-yellow-500" /> Premium
                                </Link>
                                {(userData?.isAdmin || userData?.role === 'admin') && (
                                  <Link to="/admin" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors no-underline">
                                    <FaChartLine className="text-blue-500" /> Admin Dashboard
                                  </Link>
                                )}
                                <div className="h-px bg-white/5 my-1"></div>
                                <button
                                  onClick={handleLogout}
                                  className="w-full flex items-center gap-3 px-3 py-2 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-lg transition-colors text-left"
                                >
                                  <FaSignOutAlt /> Sign Out
                                </button>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="p-6 text-center bg-white/5">
                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                  <FaUser className="text-2xl text-orange-500" />
                                </div>
                                <h5 className="text-white font-bold mb-1">Welcome Guest!</h5>
                                <p className="text-gray-400 text-xs">Sign in to manage your orders & profile</p>
                              </div>
                              <div className="p-2 flex flex-col gap-2">
                                <button
                                  onClick={() => navigate('/login')}
                                  className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-bold transition-colors"
                                >
                                  Sign In
                                </button>
                                <button
                                  onClick={() => navigate('/signup')}
                                  className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg font-bold transition-colors border border-white/10"
                                >
                                  Create Account
                                </button>
                              </div>
                            </>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                  className="lg:hidden w-10 h-10 text-white flex items-center justify-center"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-[#1a1a2e]/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
              >
                <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl no-underline ${location.pathname === link.path
                        ? 'bg-orange-500/20 text-orange-500'
                        : 'text-gray-300 hover:bg-white/5'
                        }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-xl">{link.icon}</span>
                      <span className="font-medium">{link.label}</span>
                      {link.badge && (
                        <span className="ml-auto text-xs font-bold bg-orange-500 text-white px-2 py-0.5 rounded">
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      )}

      {/* Main Content Area */}
      <main className="flex-grow w-full">
        {children}
      </main>

      {/* Footer */}
      {!location.pathname.startsWith('/admin') && (
        <footer className="relative z-30 bg-black/60 backdrop-blur-xl pt-20 pb-10 border-t border-white/5 mt-auto">
          {/* Glow effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent shadow-[0_0_10px_rgba(255,107,53,0.3)]"></div>

          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-tr from-orange-500 to-yellow-500 rounded-full flex items-center justify-center text-xl shadow-lg">
                    🍔
                  </div>
                  <span className="text-2xl font-bold text-white tracking-tight">Food<span className="text-orange-500">Express</span></span>
                </div>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Delivering happiness to your doorstep with cutting-edge technology and a passion for great food.
                </p>
                <div className="flex gap-4">
                  {['Facebook', 'Twitter', 'Instagram'].map(social => (
                    <button key={social} className="w-10 h-10 rounded-full bg-white/5 hover:bg-orange-500 hover:text-white flex items-center justify-center text-gray-400 transition-all border border-white/10">
                      {social[0]}
                    </button>
                  ))}
                </div>
              </div>

              {[
                { title: "Company", links: ["About Us", "Careers", "Blog", "Press"] },
                { title: "Support", links: ["Help Center", "Safety Center", "Terms of Service", "Privacy Policy"] },
                { title: "Download", links: [] }
              ].map((col, idx) => (
                <div key={idx}>
                  <h4 className="text-white font-bold text-lg mb-6">{col.title}</h4>
                  {col.links.length > 0 ? (
                    <ul className="space-y-3">
                      {col.links.map(link => (
                        <li key={link}>
                          <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors no-underline">{link}</a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <button className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-3 rounded-xl transition-all group">
                        <FaGooglePlay className="text-2xl text-gray-400 group-hover:text-green-500 transition-colors" />
                        <div className="text-left">
                          <div className="text-[10px] text-gray-400 uppercase">Get it on</div>
                          <div className="text-sm font-bold text-white">Google Play</div>
                        </div>
                      </button>
                      <button className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-3 rounded-xl transition-all group">
                        <FaApple className="text-2xl text-gray-400 group-hover:text-white transition-colors" />
                        <div className="text-left">
                          <div className="text-[10px] text-gray-400 uppercase">Download on the</div>
                          <div className="text-sm font-bold text-white">App Store</div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-sm">
              <p>&copy; 2024 FoodExpress Inc. All rights reserved.</p>
            </div>
          </div>
        </footer>
      )}
      <CartDrawer />
    </div>
  );
};

export default Layout;
