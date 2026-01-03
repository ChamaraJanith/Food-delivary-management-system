import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, InputGroup, Modal } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGoogle,
  FaFacebook, FaApple, FaArrowLeft, FaCheckCircle,
  FaTruck, FaLeaf, FaClock, FaStar, FaShieldAlt, FaCrown, FaUser
} from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import TiltCard from '../components/ui/TiltCard';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSocialLoading, setIsSocialLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState({
    username: '',
    password: ''
  });

  // --- LOGIC: PRESERVED EXACTLY ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix the errors before submitting');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5005/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        toast.success('Login successful! Welcome back!');
        const from = location.state?.from?.pathname || '/';
        navigate(from, { replace: true });
      } else {
        toast.error(data.message || 'Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsSocialLoading(true);
    try {
      // In a real app, you would get these details from Google/Facebook SDKs
      // For this demo, we'll simulate the response from the social provider
      const socialData = {
        provider: provider.toLowerCase(),
        providerId: `social_${Date.now()}`,
        email: `user_${Date.now()}@${provider.toLowerCase()}.com`,
        firstName: 'Social',
        lastName: 'User',
        avatar: provider[0]
      };

      const response = await fetch('http://localhost:5005/api/auth/social', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(socialData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        toast.success(`Logged in with ${provider}!`);
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } else {
        toast.error(`${provider} login failed at backend`);
      }
    } catch (error) {
      console.error('Social login error:', error);
      toast.error(`${provider} login failed due to network error`);
    } finally {
      setIsSocialLoading(true);
    }
  };

  const handleAdminLogin = async () => {
    if (!adminCredentials.username || !adminCredentials.password) {
      toast.error('Please enter username and password');
      return;
    }

    if (adminCredentials.username !== 'admin' || adminCredentials.password !== 'admin') {
      toast.error('Invalid admin credentials');
      return;
    }

    setIsLoading(true);
    setShowAdminModal(false);

    try {
      const response = await fetch('http://localhost:5005/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'admin@foodexpress.com',
          password: 'admin123'
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        toast.success('Admin login successful! 👑');
        navigate('/admin');
      } else {
        toast.error('Admin account not found. Please create one first.');
      }
    } catch (error) {
      console.error('Admin login error:', error);
      toast.error('Admin login failed');
    } finally {
      setIsLoading(false);
      setAdminCredentials({ username: '', password: '' });
    }
  };

  const handleForgotPassword = () => {
    toast.success('Password reset link sent to your email!');
  };

  return (
    <div className="relative min-vh-100 d-flex align-items-center justify-content-center pt-32 pb-20 overflow-hidden bg-transparent">
      {/* Styles local to the page to match the premium vibes */}
      <style>{`
        .glass-card-premium {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 3rem;
          box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.7);
        }

        .input-glass {
          background: rgba(255, 255, 255, 0.05) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          color: white !important;
          border-radius: 1.25rem !important;
          padding: 0.8rem 1.25rem !important;
          transition: all 0.3s;
        }

        .input-glass:focus {
          background: rgba(255, 255, 255, 0.1) !important;
          border-color: #ff6b35 !important;
          box-shadow: 0 0 15px rgba(255, 107, 53, 0.2) !important;
        }

        .btn-premium-orange {
          background: linear-gradient(90deg, #ff6b35, #ff4d00);
          border: none;
          color: black;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
          padding: 1.2rem;
          border-radius: 1.25rem;
          box-shadow: 0 10px 30px rgba(255, 77, 0, 0.3);
          transition: all 0.3s;
        }

        .btn-premium-orange:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(255, 77, 0, 0.5);
          color: black;
        }

        .social-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          border-radius: 1.25rem;
          padding: 0.8rem;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          font-weight: 700;
        }

        .social-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
          color: white;
        }

        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          flex-grow: 1;
        }
      `}</style>

      {/* Atmospheric Decoration */}
      <motion.div
        animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="fixed top-[-10%] left-[-10%] w-[600px] h-[600px] bg-orange-600/10 blur-[150px] rounded-full"
      />
      <motion.div
        animate={{ x: [0, -80, 0], y: [0, -30, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-red-600/10 blur-[120px] rounded-full"
      />

      <Container className="relative z-10 w-full" style={{ maxWidth: '1100px' }}>
        <Row className="g-0 justify-content-center">
          <Col lg={11}>
            <div className="glass-card-premium overflow-hidden">
              <Row className="g-0">
                {/* Form Side */}
                <Col lg={6} className="p-5 p-md-10">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="mb-10">
                      <Button
                        variant="link"
                        className="p-0 text-gray-500 hover:text-orange-500 no-underline d-flex align-items-center gap-2 mb-6 transition-colors"
                        onClick={() => navigate('/')}
                      >
                        <FaArrowLeft size={12} /> BACK TO WORLD
                      </Button>
                      <h2 className="text-5xl font-black text-white mb-2 uppercase tracking-tighter">
                        WELCOME <span className="text-orange-500">BACK</span>
                      </h2>
                      <p className="text-gray-500 font-medium">Ready to continue your culinary journey?</p>
                    </div>

                    {/* Social Logic */}
                    <div className="d-flex flex-column gap-3 mb-10">
                      <Button className="social-btn" onClick={() => handleSocialLogin('Google')} disabled={isSocialLoading}>
                        <FaGoogle className="text-red-500" /> CONTINUE WITH GOOGLE
                      </Button>
                      <Button className="social-btn" onClick={() => handleSocialLogin('Facebook')} disabled={isSocialLoading}>
                        <FaFacebook className="text-blue-500" /> CONTINUE WITH FACEBOOK
                      </Button>
                      <Button
                        className="w-100 py-3 rounded-xl font-black uppercase tracking-widest text-sm border-2 border-yellow-500/30 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 text-yellow-400 hover:from-yellow-600/30 hover:to-orange-600/30 hover:border-yellow-500/50 transition-all"
                        onClick={() => setShowAdminModal(true)}
                        disabled={isLoading}
                      >
                        <FaCrown className="me-2" /> ADMIN LOGIN
                      </Button>
                    </div>

                    <div className="d-flex align-items-center gap-4 mb-8">
                      <div className="divider" />
                      <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">OR USE EMAIL</span>
                      <div className="divider" />
                    </div>

                    <Form onSubmit={handleSubmit}>
                      <Form.Group className="mb-6">
                        <Form.Label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 ms-2">Email Address</Form.Label>
                        <InputGroup>
                          <InputGroup.Text className="bg-transparent border-0 text-orange-500 ps-4">
                            <FaEnvelope />
                          </InputGroup.Text>
                          <Form.Control
                            type="email"
                            name="email"
                            placeholder="your@email.com"
                            className="input-glass"
                            value={formData.email}
                            onChange={handleChange}
                            isInvalid={!!errors.email}
                          />
                          <Form.Control.Feedback type="invalid" className="ps-4">
                            {errors.email}
                          </Form.Control.Feedback>
                        </InputGroup>
                      </Form.Group>

                      <Form.Group className="mb-8">
                        <div className="d-flex justify-content-between mb-3 px-2">
                          <Form.Label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-0">Password</Form.Label>
                          <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest cursor-pointer hover:text-orange-400" onClick={handleForgotPassword}>Forgot Password?</span>
                        </div>
                        <InputGroup>
                          <InputGroup.Text className="bg-transparent border-0 text-orange-500 ps-4">
                            <FaLock />
                          </InputGroup.Text>
                          <Form.Control
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="••••••••"
                            className="input-glass pe-12"
                            value={formData.password}
                            onChange={handleChange}
                            isInvalid={!!errors.password}
                          />
                          <Button
                            variant="transparent"
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-0 text-gray-600 hover:text-white border-0 outline-none shadow-none"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                          </Button>
                          <Form.Control.Feedback type="invalid" className="ps-4">
                            {errors.password}
                          </Form.Control.Feedback>
                        </InputGroup>
                      </Form.Group>

                      <Button type="submit" className="w-100 btn-premium-orange mb-8" disabled={isLoading}>
                        {isLoading ? 'SIGNING IN...' : 'CONTINUE EXPLORING'}
                      </Button>

                      <p className="text-center text-gray-500 font-medium">
                        New explorer?{' '}
                        <Link to="/signup" className="text-orange-500 font-black decoration-none hover:text-orange-400">CREATE ACCOUNT</Link>
                      </p>
                    </Form>
                  </motion.div>
                </Col>

                {/* Visual Side */}
                <Col lg={6} className="d-none d-lg-block relative">
                  <div className="h-100 relative">
                    <img
                      src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&auto=format&fit=crop"
                      alt="Culinary Scene"
                      className="w-full h-full object-cover grayscale opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-[#050505] via-transparent to-transparent d-none d-lg-block" />
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-transparent" />

                    <div className="absolute inset-0 d-flex flex-column justify-content-center p-12 text-white">
                      <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <div className="glass-card-premium p-8 border-white/5 bg-black/40 backdrop-blur-3xl">
                          <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-[0_0_30px_#ff6b35]">
                            <FaShieldAlt className="text-black" />
                          </div>
                          <h3 className="text-4xl font-black mb-4 uppercase tracking-tighter leading-none">SECURE <br />CULINARY ACCESS</h3>
                          <p className="text-gray-400 leading-relaxed mb-8">Your data is locked behind aviation-grade encryption, ensuring your hunger history stays private.</p>
                          <div className="flex flex-col gap-4">
                            {[
                              { icon: <FaStar />, text: "Priority Delivery Access" },
                              { icon: <FaClock />, text: "Real-time AI Tracking" },
                              { icon: <FaLeaf />, text: "Sustainable Rewards" }
                            ].map((item, i) => (
                              <div key={i} className="flex items-center gap-3">
                                <div className="text-orange-500">{item.icon}</div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{item.text}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Admin Login Modal */}
      <Modal show={showAdminModal} onHide={() => setShowAdminModal(false)} centered>
        <Modal.Header closeButton className="bg-dark border-secondary">
          <Modal.Title className="text-white d-flex align-items-center gap-2">
            <FaCrown className="text-warning" /> Admin Login
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark p-4">
          <Form>
            <Form.Group className="mb-3">
              <Form.Label className="text-white-50 small fw-bold">Username</Form.Label>
              <InputGroup>
                <InputGroup.Text className="bg-transparent border-secondary text-warning">
                  <FaUser />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Enter admin username"
                  value={adminCredentials.username}
                  onChange={(e) => setAdminCredentials({ ...adminCredentials, username: e.target.value })}
                  className="bg-dark text-white border-secondary"
                  autoFocus
                />
              </InputGroup>
              <Form.Text className="text-white-50 small">Default: admin</Form.Text>
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label className="text-white-50 small fw-bold">Password</Form.Label>
              <InputGroup>
                <InputGroup.Text className="bg-transparent border-secondary text-warning">
                  <FaLock />
                </InputGroup.Text>
                <Form.Control
                  type="password"
                  placeholder="Enter admin password"
                  value={adminCredentials.password}
                  onChange={(e) => setAdminCredentials({ ...adminCredentials, password: e.target.value })}
                  onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                  className="bg-dark text-white border-secondary"
                />
              </InputGroup>
              <Form.Text className="text-white-50 small">Default: admin</Form.Text>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="bg-dark border-secondary">
          <Button variant="outline-secondary" onClick={() => setShowAdminModal(false)}>
            Cancel
          </Button>
          <Button
            variant="warning"
            onClick={handleAdminLogin}
            disabled={isLoading}
            className="px-4 fw-bold"
          >
            {isLoading ? 'Logging in...' : 'Login as Admin'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LoginPage;