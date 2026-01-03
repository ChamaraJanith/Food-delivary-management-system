import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const CartContext = createContext();
const API_URL = 'http://localhost:5005/api/cart';

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const location = useLocation();
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const getAuthHeader = () => {
        const token = localStorage.getItem('token');
        return token ? {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        } : {
            'Content-Type': 'application/json'
        };
    };

    const fetchCart = useCallback(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            // Load from localStorage for guests
            const savedCart = localStorage.getItem('food_express_cart');
            if (savedCart) {
                try {
                    setCartItems(JSON.parse(savedCart));
                } catch (e) {
                    console.error('Failed to parse local cart');
                }
            }
            return;
        }

        try {
            setLoading(true);
            const response = await fetch(API_URL, {
                headers: getAuthHeader()
            });
            if (response.status === 401) {
                // Token is invalid/expired - clear it
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                setCartItems([]);
                return;
            }
            const result = await response.json();
            if (result.success) {
                setCartItems(result.data.items);
            }
        } catch (error) {
            console.error('Error fetching cart from backend:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    // Initial load & Re-fetch on login/logout or route changes
    useEffect(() => {
        fetchCart();

        // Listen for storage changes (like logout from another tab)
        const handleStorageChange = (e) => {
            if (e.key === 'token') {
                fetchCart();
            }
        };
        window.addEventListener('storage', handleStorageChange);

        return () => window.removeEventListener('storage', handleStorageChange);
    }, [fetchCart, location.pathname]);

    // Guest persistence
    useEffect(() => {
        if (!localStorage.getItem('token')) {
            localStorage.setItem('food_express_cart', JSON.stringify(cartItems));
        }
    }, [cartItems]);

    const addToCart = async (product) => {
        const token = localStorage.getItem('token');
        // Ensure we have a consistent ID
        const productId = product._id || product.id;
        const normalizedProduct = { ...product, id: productId };

        // Optimistic UI update
        const existingItem = cartItems.find(item => item.id === productId);
        if (existingItem) {
            setCartItems(prev => prev.map(item =>
                item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
            ));
            toast.success(`Incremented ${product.name}`);
        } else {
            setCartItems(prev => [...prev, { ...normalizedProduct, quantity: 1 }]);
            toast.success(`Added ${product.name} to cart`);
        }

        if (token) {
            try {
                await fetch(`${API_URL}/add`, {
                    method: 'POST',
                    headers: getAuthHeader(),
                    body: JSON.stringify({ item: normalizedProduct })
                });
            } catch (error) {
                console.error('Failed to sync add to backend');
            }
        }
    };

    const removeFromCart = async (productId) => {
        const token = localStorage.getItem('token');
        const itemToRemove = cartItems.find(item => item.id === productId);

        setCartItems(prev => prev.filter(item => item.id !== productId));
        if (itemToRemove) toast.error(`Removed ${itemToRemove.name}`);

        if (token) {
            try {
                await fetch(`${API_URL}/remove/${productId}`, {
                    method: 'DELETE',
                    headers: getAuthHeader()
                });
            } catch (error) {
                console.error('Failed to sync remove to backend');
            }
        }
    };

    const updateQuantity = async (productId, delta) => {
        const token = localStorage.getItem('token');

        setCartItems(prev => prev.map(item => {
            if (item.id === productId) {
                return { ...item, quantity: Math.max(1, item.quantity + delta) };
            }
            return item;
        }));

        if (token) {
            try {
                await fetch(`${API_URL}/update`, {
                    method: 'PUT',
                    headers: getAuthHeader(),
                    body: JSON.stringify({ productId, delta })
                });
            } catch (error) {
                console.error('Failed to sync update to backend');
            }
        }
    };

    const clearCart = async () => {
        const token = localStorage.getItem('token');
        setCartItems([]);
        localStorage.removeItem('food_express_cart');

        if (token) {
            try {
                await fetch(`${API_URL}/clear`, {
                    method: 'DELETE',
                    headers: getAuthHeader()
                });
            } catch (error) {
                console.error('Failed to sync clear to backend');
            }
        }
    };

    const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
    const toggleCart = () => setIsCartOpen(!isCartOpen);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartTotal,
            cartCount,
            isCartOpen,
            toggleCart,
            setIsCartOpen,
            loading
        }}>
            {children}
        </CartContext.Provider>
    );
};
