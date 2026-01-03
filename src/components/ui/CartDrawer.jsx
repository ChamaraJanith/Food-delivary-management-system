import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import {
    FaTimes, FaTrash, FaPlus, FaMinus, FaShoppingCart,
    FaArrowRight, FaCreditCard, FaHotjar
} from 'react-icons/fa';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
    const navigate = useNavigate();
    const {
        isCartOpen, toggleCart, cartItems,
        updateQuantity, removeFromCart, cartTotal
    } = useCart();

    const handleCheckout = () => {
        toggleCart();
        navigate('/checkout');
    };

    const drawerVariants = {
        hidden: { x: '100%' },
        visible: { x: 0 },
        exit: { x: '100%' }
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Drawer */}
                    <motion.div
                        variants={drawerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0a0a0f] z-[101] shadow-2xl border-l border-white/5 flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/40">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-black">
                                    <FaShoppingCart />
                                </div>
                                <div>
                                    <h5 className="text-white font-black uppercase tracking-tighter mb-0">My Cart</h5>
                                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                                        {cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'} Ready
                                    </span>
                                </div>
                            </div>
                            <button
                                onClick={toggleCart}
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* Items List */}
                        <div className="flex-grow overflow-y-auto p-6 custom-scrollbar">
                            {cartItems.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center">
                                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-dashed border-white/10">
                                        <FaShoppingCart className="text-gray-600 text-3xl" />
                                    </div>
                                    <h6 className="text-white font-bold uppercase">Cart is Empty</h6>
                                    <p className="text-gray-500 text-sm max-w-[200px]">Looks like you haven't added any magic to your cart yet.</p>
                                    <Button
                                        onClick={toggleCart}
                                        className="mt-4 bg-orange-500 border-0 rounded-pill px-6 font-bold text-black uppercase tracking-widest text-xs"
                                    >
                                        Start Exploring
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {cartItems.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="p-4 rounded-3xl bg-white/5 border border-white/5 flex gap-4 group hover:bg-white/[0.08] transition-all"
                                        >
                                            <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-black/40 border border-white/5">
                                                <img
                                                    src={item.image || 'https://via.placeholder.com/80'}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-grow">
                                                <div className="flex justify-between items-start mb-1">
                                                    <h6 className="text-white font-bold mb-0 text-sm">{item.name}</h6>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-gray-600 hover:text-red-500 transition-colors"
                                                    >
                                                        <FaTrash size={12} />
                                                    </button>
                                                </div>
                                                <div className="text-orange-500 font-black text-sm mb-3">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3 bg-black/40 rounded-pill border border-white/5 p-1 px-3">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="text-gray-400 hover:text-white transition-colors"
                                                        >
                                                            <FaMinus size={10} />
                                                        </button>
                                                        <span className="text-white font-bold text-xs w-4 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="text-gray-400 hover:text-white transition-colors"
                                                        >
                                                            <FaPlus size={10} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {cartItems.length > 0 && (
                            <div className="p-6 bg-black/60 border-t border-white/5">
                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-gray-500 text-xs font-bold uppercase tracking-widest">
                                        <span>Subtotal</span>
                                        <span className="text-white">${cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500 text-xs font-bold uppercase tracking-widest">
                                        <span>Delivery Protocol</span>
                                        <span className="text-green-500">FREE</span>
                                    </div>
                                    <div className="h-px bg-white/5" />
                                    <div className="flex justify-between text-white text-lg font-black uppercase">
                                        <span>Total</span>
                                        <span className="text-orange-500">${cartTotal.toFixed(2)}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    className="w-full py-4 bg-orange-500 border-0 rounded-2xl flex items-center justify-center gap-3 text-black font-black uppercase tracking-widest shadow-xl shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all group"
                                >
                                    <FaCreditCard />
                                    Initialize Checkout
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </button>

                                <div className="flex items-center justify-center gap-2 mt-4 text-[9px] text-gray-600 font-black uppercase tracking-widest">
                                    <FaHotjar className="text-orange-900" /> Secure Payment Grid Active
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
