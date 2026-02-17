import React, { createContext, useState, useContext, useMemo } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [appliedPromo, setAppliedPromo] = useState(null);

    const coupons = [
        { code: 'SAVE10', discount: 0.1, message: '10% discount applied!' },
        { code: 'FRESH20', discount: 0.2, message: '20% discount applied!' },
    ];

    const addToCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => item.id === product.id);
            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevItems, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => item.id === productId);
            if (!existingItem) return prevItems;

            if (existingItem.quantity === 1) {
                return prevItems.filter((item) => item.id !== productId);
            }
            return prevItems.map((item) =>
                item.id === productId
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            );
        });
    };

    const applyPromoCode = (code) => {
        const promo = coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
        if (promo) {
            setAppliedPromo(promo);
            return { success: true, message: promo.message };
        }
        return { success: false, message: 'Invalid promo code' };
    };

    const removePromoCode = () => {
        setAppliedPromo(null);
    };

    const clearCart = () => {
        setCartItems([]);
        setAppliedPromo(null);
    };

    const subtotal = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    }, [cartItems]);

    const discountAmount = useMemo(() => {
        if (!appliedPromo) return 0;
        return Math.round(subtotal * appliedPromo.discount);
    }, [subtotal, appliedPromo]);

    const cartTotal = useMemo(() => {
        return subtotal - discountAmount;
    }, [subtotal, discountAmount]);

    const totalItems = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    }, [cartItems]);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                applyPromoCode,
                removePromoCode,
                appliedPromo,
                discountAmount,
                subtotal,
                clearCart,
                cartTotal,
                totalItems,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
