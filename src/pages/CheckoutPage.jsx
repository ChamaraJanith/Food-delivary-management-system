import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, InputGroup } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import {
    FaCreditCard, FaLock, FaMapMarkerAlt, FaCheckCircle,
    FaArrowLeft, FaShieldAlt, FaTruck, FaCcVisa, FaCcMastercard
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const CheckoutPage = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success
    const [loading, setLoading] = useState(false);

    const [user, setUser] = useState(null);
    const [savedCards, setSavedCards] = useState([]);
    const [selectedCardId, setSelectedCardId] = useState(null);
    const [address, setAddress] = useState({
        street: '123 Tech Lane',
        city: 'Cyber City',
        phone: '077 123 4567'
    });

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);

                // Load saved cards
                const cards = localStorage.getItem(`paymentCards_${parsedUser._id}`);
                if (cards) {
                    const parsedCards = JSON.parse(cards);
                    setSavedCards(parsedCards);
                    const defaultCard = parsedCards.find(c => c.isDefault) || parsedCards[0];
                    if (defaultCard) setSelectedCardId(defaultCard.id);
                }

                // Load saved address
                if (parsedUser.addresses && parsedUser.addresses.length > 0) {
                    const defAddr = parsedUser.addresses.find(a => a.isDefault) || parsedUser.addresses[0];
                    setAddress({
                        street: defAddr.street,
                        city: defAddr.city,
                        phone: parsedUser.phone || parsedUser.phone || '077 123 4567'
                    });
                }
            } catch (err) {
                console.error("Error loading profile data for checkout:", err);
            }
        }
    }, []);

    const deliveryFee = 2.99;
    const totalAmount = cartTotal + deliveryFee;

    const handleProcessPayment = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate Payment Processing
        setTimeout(async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch('http://localhost:5005/api/orders', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        items: cartItems,
                        subtotal: cartTotal,
                        deliveryFee: deliveryFee,
                        total: totalAmount,
                        paymentMethod: 'credit_card',
                        deliveryAddress: address
                    })
                });

                const result = await response.json();
                if (result.success) {
                    setStep(3);
                    clearCart();
                    toast.success('Order Placed Successfully!');
                } else {
                    toast.error(result.message || 'Failed to place order');
                }
            } catch (error) {
                toast.error('Connection error');
            } finally {
                setLoading(false);
            }
        }, 2000);
    };

    if (cartItems.length === 0 && step !== 3) {
        return (
            <div className="min-h-screen pt-32 text-center text-white">
                <h2>Your cart is empty</h2>
                <Button onClick={() => navigate('/menu')} className="mt-4 bg-orange-500 border-0 px-5">Go to Menu</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
            {/* Atmospheric Backgrounds */}
            <div className="absolute top-0 left-0 w-full h-full bg-[#0a0a0f] z-[-1]" />
            <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-orange-500/10 blur-[150px] rounded-full" />

            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex items-center gap-4 mb-10">
                        <Button
                            variant="transparent"
                            onClick={() => step === 1 ? navigate(-1) : setStep(1)}
                            className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-orange-500/20"
                        >
                            <FaArrowLeft />
                        </Button>
                        <h1 className="text-4xl font-black text-white uppercase tracking-tighter">Secure Checkout</h1>
                    </div>

                    <Row className="g-5">
                        <Col lg={8}>
                            <AnimatePresence mode="wait">
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                    >
                                        <Card className="bg-white border-0 shadow-2xl p-8 rounded-[2rem]">
                                            <h3 className="text-2xl font-bold text-black mb-8 flex items-center gap-3">
                                                <FaMapMarkerAlt className="text-orange-500" /> Delivery Details
                                            </h3>
                                            <Form>
                                                <Row>
                                                    <Col md={12} className="mb-4">
                                                        <Form.Label className="text-gray-400 text-xs font-black uppercase tracking-widest">Delivery Address</Form.Label>
                                                        <Form.Control
                                                            className="bg-white border-gray-300 text-black py-3 rounded-xl focus:border-orange-500 shadow-none"
                                                            value={address.street}
                                                            onChange={(e) => setAddress({ ...address, street: e.target.value })}
                                                        />
                                                    </Col>
                                                    <Col md={6} className="mb-4">
                                                        <Form.Label className="text-gray-400 text-xs font-black uppercase tracking-widest">City</Form.Label>
                                                        <Form.Control
                                                            className="bg-white border-gray-300 text-black py-3 rounded-xl focus:border-orange-500 shadow-none"
                                                            value={address.city}
                                                            onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                                        />
                                                    </Col>
                                                    <Col md={6} className="mb-4">
                                                        <Form.Label className="text-gray-400 text-xs font-black uppercase tracking-widest">Phone Number</Form.Label>
                                                        <Form.Control
                                                            className="bg-white border-gray-300 text-black py-3 rounded-xl focus:border-orange-500 shadow-none"
                                                            value={address.phone}
                                                            onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                                                        />
                                                    </Col>
                                                </Row>
                                                <Button
                                                    onClick={() => setStep(2)}
                                                    className="w-full py-4 mt-6 bg-gradient-to-r from-orange-500 to-red-600 border-0 font-black uppercase tracking-widest rounded-2xl shadow-xl hover:scale-[1.02] transition-all"
                                                >
                                                    Continue to Payment
                                                </Button>
                                            </Form>
                                        </Card>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                    >
                                        <Card className="bg-white border-0 shadow-2xl p-8 rounded-[2rem]">
                                            <div className="flex justify-between items-center mb-8">
                                                <h3 className="text-2xl font-bold text-black flex items-center gap-3">
                                                    <FaCreditCard className="text-orange-500" /> Payment Gateway
                                                </h3>
                                                <div className="flex gap-2 text-2xl text-gray-500">
                                                    <FaCcVisa /> <FaCcMastercard />
                                                </div>
                                            </div>

                                            <div className="p-6 bg-orange-50 border border-orange-100 rounded-2xl mb-8 flex items-center gap-4">
                                                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xl">
                                                    <FaShieldAlt />
                                                </div>
                                                <div>
                                                    <div className="text-black font-black uppercase text-sm tracking-tighter">Secure Transaction Active</div>
                                                    <div className="text-xs text-orange-600 font-bold uppercase tracking-widest">256-Bit SSL Encryption</div>
                                                </div>
                                            </div>

                                            {savedCards.length > 0 && (
                                                <div className="mb-8">
                                                    <h6 className="text-gray-400 text-xs font-black uppercase tracking-widest mb-4">Select Saved Card</h6>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                        {savedCards.map(card => (
                                                            <div 
                                                                key={card.id}
                                                                onClick={() => setSelectedCardId(card.id)}
                                                                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${selectedCardId === card.id ? 'border-orange-500 bg-orange-50 shadow-md' : 'border-gray-100 bg-white hover:border-orange-200'}`}
                                                            >
                                                                <div className="flex justify-between items-start mb-2">
                                                                    <div className="text-2xl">
                                                                        {card.cardType === 'Visa' ? <FaCcVisa className="text-blue-600" /> : <FaCcMastercard className="text-red-600" />}
                                                                    </div>
                                                                    {selectedCardId === card.id && <FaCheckCircle className="text-orange-500" />}
                                                                </div>
                                                                <div className="font-black text-black text-sm tracking-tight">•••• •••• •••• {card.lastFour}</div>
                                                                <div className="text-[10px] text-gray-400 font-bold uppercase mt-1">{card.cardHolder}</div>
                                                            </div>
                                                        ))}
                                                        <div 
                                                            onClick={() => setSelectedCardId('new')}
                                                            className={`p-4 rounded-2xl border-2 border-dashed cursor-pointer transition-all flex items-center justify-center text-gray-400 hover:text-orange-500 hover:border-orange-500 ${selectedCardId === 'new' ? 'border-orange-500 text-orange-500 bg-orange-50' : ''}`}
                                                        >
                                                            <span className="font-bold uppercase text-[10px] tracking-widest">+ Use Different Card</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <Form onSubmit={handleProcessPayment}>
                                                {(selectedCardId === 'new' || savedCards.length === 0) && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="mb-4">
                                                            <Form.Label className="text-gray-400 text-xs font-black uppercase tracking-widest">Card Holder Name</Form.Label>
                                                            <Form.Control
                                                                placeholder="M. A. R. PERERA"
                                                                className="bg-white border-gray-300 text-black py-3 rounded-xl focus:border-orange-500 shadow-none font-black"
                                                                required={selectedCardId === 'new' || savedCards.length === 0}
                                                            />
                                                        </div>
                                                        <div className="mb-4">
                                                            <Form.Label className="text-gray-400 text-xs font-black uppercase tracking-widest">Card Number</Form.Label>
                                                            <InputGroup className="bg-black/40 border border-white/10 rounded-xl">
                                                                <Form.Control
                                                                    placeholder="4242 4242 4242 4242"
                                                                    className="bg-white border-0 text-black py-3 shadow-none font-mono"
                                                                    required={selectedCardId === 'new' || savedCards.length === 0}
                                                                />
                                                                <InputGroup.Text className="bg-transparent border-0 text-gray-500">
                                                                    <FaLock />
                                                                </InputGroup.Text>
                                                            </InputGroup>
                                                        </div>
                                                        <Row>
                                                            <Col md={6} className="mb-4">
                                                                <Form.Label className="text-gray-400 text-xs font-black uppercase tracking-widest">Expiry Date</Form.Label>
                                                                <Form.Control
                                                                    placeholder="MM/YY"
                                                                    className="bg-white border-gray-300 text-black py-3 rounded-xl shadow-none font-black"
                                                                    required={selectedCardId === 'new' || savedCards.length === 0}
                                                                />
                                                            </Col>
                                                            <Col md={6} className="mb-4">
                                                                <Form.Label className="text-gray-400 text-xs font-black uppercase tracking-widest">CVV</Form.Label>
                                                                <Form.Control
                                                                    placeholder="***"
                                                                    type="password"
                                                                    className="bg-white border-gray-300 text-black py-3 rounded-xl shadow-none font-black"
                                                                    required={selectedCardId === 'new' || savedCards.length === 0}
                                                                />
                                                            </Col>
                                                        </Row>
                                                    </motion.div>
                                                )}

                                                {selectedCardId !== 'new' && savedCards.length > 0 && (
                                                    <div className="mb-6 p-4 bg-gray-50 rounded-2xl border border-gray-100 italic text-sm text-gray-500 text-center">
                                                        Securely using your saved card ending in <b>{savedCards.find(c => c.id === selectedCardId)?.lastFour}</b>
                                                    </div>
                                                )}

                                                <Button
                                                    type="submit"
                                                    disabled={loading}
                                                    className="w-full py-4 mt-6 bg-gradient-to-r from-orange-500 to-red-600 border-0 font-black uppercase tracking-widest rounded-2xl shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                                                >
                                                    {loading ? (
                                                        <motion.div
                                                            animate={{ rotate: 360 }}
                                                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                                            className="w-6 h-6 border-4 border-white border-t-transparent rounded-full"
                                                        />
                                                    ) : (
                                                        <>PAY ${totalAmount.toFixed(2)} NOW</>
                                                    )}
                                                </Button>
                                            </Form>
                                        </Card>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center py-20"
                                    >
                                        <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(34,197,94,0.3)]">
                                            <FaCheckCircle className="text-white text-6xl" />
                                        </div>
                                        <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-4">Payment Confirmed</h2>
                                        <p className="text-gray-400 mb-10 max-w-md mx-auto">Your culinary mission has been received. Our chefs are already initiating preparation protocols.</p>
                                        <div className="flex gap-4 justify-center">
                                            <Button
                                                onClick={() => navigate('/profile')}
                                                className="bg-white/5 border-white/10 hover:bg-white/10 px-8 py-3 rounded-xl font-black uppercase tracking-widest"
                                            >
                                                Track Order
                                            </Button>
                                            <Button
                                                onClick={() => navigate('/')}
                                                className="bg-orange-500 border-0 px-8 py-3 rounded-xl font-black text-black uppercase tracking-widest"
                                            >
                                                Return Home
                                            </Button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Col>

                        <Col lg={4}>
                            <Card className="bg-white border-0 shadow-2xl p-8 rounded-[2rem] sticky top-32">
                                <h3 className="text-xl font-bold text-black mb-6 uppercase tracking-widest border-b border-gray-100 pb-4">Order Summary</h3>
                                <div className="max-h-[300px] overflow-y-auto pr-2 mb-6 thin-scrollbar">
                                    {cartItems.map(item => (
                                        <div key={item.id} className="flex justify-between items-center mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden border border-gray-100">
                                                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <div className="text-black font-bold text-sm tracking-tight">{item.name}</div>
                                                    <div className="text-gray-500 text-[10px] font-black uppercase">QTY: {item.quantity}</div>
                                                </div>
                                            </div>
                                            <span className="text-black font-black text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-3 pt-6 border-t border-gray-100">
                                    <div className="flex justify-between text-gray-500 text-xs font-black uppercase tracking-widest">
                                        <span>Subtotal</span>
                                        <span className="text-black">${cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500 text-xs font-black uppercase tracking-widest">
                                        <span>Delivery Fee</span>
                                        <span className="text-black">${deliveryFee.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-4 border-t border-orange-100 mt-4">
                                        <span className="text-orange-600 font-black text-lg uppercase tracking-tighter">Total Amount</span>
                                        <span className="text-black font-black text-3xl">${totalAmount.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="mt-8 flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-600">
                                    <FaLock className="text-gray-700" /> Secure Checkout Protected By 256-bit SSL
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </motion.div>
            </Container>

            <style>{`
                .thin-scrollbar::-webkit-scrollbar { width: 4px; }
                .thin-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default CheckoutPage;
