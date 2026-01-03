import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, ProgressBar, Stack, InputGroup } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUser,
  FaPhone, FaCheck, FaTimes, FaArrowLeft, FaGoogle,
  FaFacebook, FaApple, FaBirthdayCake, FaVenusMars,
  FaChartLine, FaHeadset, FaStar, FaShieldAlt
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const SignupPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    birthDate: '',
    gender: '',
    termsAccepted: false,
    newsletter: true,
    specialOffers: true
  });

  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    hasLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecial: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const currentErrors = validateStep(step);
    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      toast.error('Please fix errors before continuing');
      return;
    }

    if (step < 3) {
      setStep(step + 1);
      return;
    }

    setIsSubmitting(true);
    try {
      const userData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone || undefined,
        password: formData.password,
        birthDate: formData.birthDate || undefined,
        gender: formData.gender || undefined,
        newsletter: formData.newsletter,
        specialOffers: formData.specialOffers
      };

      const response = await fetch('http://localhost:5005/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });

      const data = await response.json();
      if (response.ok) {
        if (data.token) localStorage.setItem('token', data.token);
        if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
        toast.success('Account created successfully! Welcome!');
        navigate('/');
      } else {
        toast.error(data.message || 'Registration failed.');
      }
    } catch (error) {
      toast.error('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const validateStep = (stepNumber) => {
    const newErrors = {};
    if (stepNumber === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'Required';
      if (!formData.lastName.trim()) newErrors.lastName = 'Required';
      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    }
    if (stepNumber === 2) {
      if (!formData.password || formData.password.length < 8) newErrors.password = 'Min 8 characters';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    }
    if (stepNumber === 3 && !formData.termsAccepted) newErrors.termsAccepted = 'Required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (name === 'password') checkPasswordStrength(value);
  };

  const checkPasswordStrength = (password) => {
    const checks = {
      hasLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };
    setPasswordStrength({ ...checks, score: Object.values(checks).filter(Boolean).length });
  };

  return (
    <div className="relative min-vh-100 d-flex align-items-center justify-content-center pt-32 pb-20 overflow-hidden bg-transparent">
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
        }

        .btn-premium-orange {
          background: linear-gradient(90deg, #ff6b35, #ff4d00);
          border: none;
          color: black;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
          padding: 1rem;
          border-radius: 1.25rem;
          box-shadow: 0 10px 30px rgba(255, 77, 0, 0.3);
          transition: all 0.3s;
        }

        .btn-premium-orange:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(255, 77, 0, 0.5);
          color: black;
        }

        .step-pill {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          transition: all 0.3s;
        }

        .step-pill.active {
          background: #ff6b35;
          box-shadow: 0 0 10px #ff6b35;
          width: 24px;
        }
      `}</style>

      {/* Atmospheric Decoration */}
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="fixed top-[10%] right-[-10%] w-[500px] h-[500px] bg-orange-600/10 blur-[150px] rounded-full"
      />
      <motion.div
        animate={{ x: [0, -60, 0], y: [0, -20, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="fixed bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-red-600/10 blur-[120px] rounded-full"
      />

      <Container style={{ maxWidth: '1000px' }}>
        <div className="glass-card-premium overflow-hidden">
          <Row className="g-0">
            <Col lg={7} className="p-5 p-md-10 border-end border-white/5">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="d-flex justify-content-between align-items-center mb-8">
                  <Button variant="link" className="p-0 text-gray-500 no-underline text-xs font-black uppercase tracking-widest" onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)}>
                    <FaArrowLeft className="me-2" /> {step > 1 ? 'Go Back' : 'Home'}
                  </Button>
                  <div className="d-flex gap-2">
                    {[1, 2, 3].map(s => <div key={s} className={`step-pill ${step >= s ? 'active' : ''}`} />)}
                  </div>
                </div>

                <div className="mb-10">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">CREATE <span className="text-orange-500">ACCOUNT</span></h2>
                  <p className="text-gray-500 text-sm font-medium">Join the culinary revolution today.</p>
                </div>

                <Form onSubmit={handleSubmit}>
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div key="s1" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }}>
                        <Row className="g-4 mb-4">
                          <Col md={6}>
                            <Form.Label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ms-2">First Name</Form.Label>
                            <Form.Control type="text" name="firstName" placeholder="Aruna" className="input-glass" value={formData.firstName} onChange={handleChange} isInvalid={!!errors.firstName} />
                          </Col>
                          <Col md={6}>
                            <Form.Label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ms-2">Last Name</Form.Label>
                            <Form.Control type="text" name="lastName" placeholder="Siri" className="input-glass" value={formData.lastName} onChange={handleChange} isInvalid={!!errors.lastName} />
                          </Col>
                        </Row>
                        <div className="mb-4">
                          <Form.Label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ms-2">Email Address</Form.Label>
                          <Form.Control type="email" name="email" placeholder="explorer@world.com" className="input-glass" value={formData.email} onChange={handleChange} isInvalid={!!errors.email} />
                        </div>
                        <div className="mb-8">
                          <Form.Label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ms-2">Phone (Optional)</Form.Label>
                          <Form.Control type="tel" name="phone" placeholder="+94 7X XXX XXXX" className="input-glass" value={formData.phone} onChange={handleChange} />
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="s2" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }}>
                        <div className="mb-4">
                          <Form.Label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ms-2">Master Password</Form.Label>
                          <Form.Control type="password" name="password" placeholder="••••••••" className="input-glass" value={formData.password} onChange={handleChange} isInvalid={!!errors.password} />
                        </div>
                        <div className="mb-8">
                          <Form.Label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ms-2">Confirm Identity</Form.Label>
                          <Form.Control type="password" name="confirmPassword" placeholder="••••••••" className="input-glass" value={formData.confirmPassword} onChange={handleChange} isInvalid={!!errors.confirmPassword} />
                        </div>
                        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-8">
                          <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">Security Strength</div>
                          <ProgressBar now={(passwordStrength.score / 5) * 100} variant={passwordStrength.score < 3 ? 'danger' : 'success'} className="bg-white/5 h-1 mb-4" />
                          <div className="grid grid-cols-2 gap-2">
                            {['Lenth 8+', 'Uppercase', 'Lowercase', 'Number', 'Symbol'].map((r, i) => (
                              <div key={r} className="flex align-items-center gap-2 text-[8px] font-black uppercase text-gray-600">
                                <div className={`w-1.5 h-1.5 rounded-full ${Object.values(passwordStrength)[i + 1] ? 'bg-green-500' : 'bg-gray-700'}`} /> {r}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div key="s3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }}>
                        <div className="glass-card-premium p-6 border-white/5 mb-8 text-xs text-gray-500 leading-relaxed">
                          By clicking create, you agree to our 100% Culinary Privacy Pledge. We track your hunger, not your life.
                        </div>
                        <Form.Check type="checkbox" name="termsAccepted" checked={formData.termsAccepted} onChange={handleChange} label="I AGREE TO THE CULINARY PROTOCOLS" className="text-gray-400 font-black text-[10px] mb-6 custom-checkbox" />
                        <Form.Check type="checkbox" name="newsletter" checked={formData.newsletter} onChange={handleChange} label="SEND ME NIGHTLY FLAVOR DROPS" className="text-gray-400 font-black text-[10px] mb-8" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button type="submit" className="w-100 btn-premium-orange py-4 mb-6">
                    {isSubmitting ? 'INITIATING...' : step < 3 ? 'CONTINUE PHASE' : 'LAUNCH ACCOUNT'}
                  </Button>

                  <p className="text-center text-gray-600 text-xs font-medium">
                    Already exploring?{' '}
                    <Link to="/login" className="text-orange-500 font-black no-underline">SIGN IN HERE</Link>
                  </p>
                </Form>
              </motion.div>
            </Col>

            <Col lg={5} className="d-none d-lg-block relative">
              <div className="h-100 p-10 d-flex flex-column justify-content-center">
                <div className="glass-card-premium p-8 border-white/5 bg-black/20">
                  <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">MEMBER <br /><span className="text-orange-500">BENEFITS</span></h3>
                  <div className="flex flex-col gap-6 mt-8">
                    {[
                      { icon: <FaStar />, title: "GOLD STATUS", desc: "Unlock 0% delivery fees" },
                      { icon: <FaShieldAlt />, title: "DATA SHIELD", desc: "256-bit flavor protection" },
                      { icon: <FaChartLine />, title: "SMART TASTE", desc: "AI profile recommendations" }
                    ].map(b => (
                      <div key={b.title} className="flex gap-4">
                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 flex-shrink-0">
                          {b.icon}
                        </div>
                        <div>
                          <div className="text-[10px] font-black text-white uppercase tracking-widest">{b.title}</div>
                          <p className="text-gray-600 text-[10px] mb-0">{b.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
};

export default SignupPage;