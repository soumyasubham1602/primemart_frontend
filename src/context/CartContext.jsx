import React, { createContext, useState, useEffect, useContext } from 'react';
import { cartService } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], totalAmount: 0, itemCount: 0 });
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    if (!user) {
      setCart({ items: [], totalAmount: 0, itemCount: 0 });
      return;
    }
    setLoading(true);
    try {
      const res = await cartService.getCart();
      setCart(res.data);
    } catch (err) {
      console.error("Failed to load cart", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    if (!user) throw new Error("Please log in to add items to cart.");
    const res = await cartService.addToCart(productId, quantity);
    setCart(res.data);
    return res.data;
  };

  const updateQuantity = async (itemId, quantity) => {
    const res = await cartService.updateCartItem(itemId, quantity);
    setCart(res.data);
    return res.data;
  };

  const removeFromCart = async (itemId) => {
    const res = await cartService.removeCartItem(itemId);
    setCart(res.data);
    return res.data;
  };

  const clearCartState = () => {
    setCart({ items: [], totalAmount: 0, itemCount: 0 });
  };

  return (
    <CartContext.Provider value={{ cart, loading, fetchCart, addToCart, updateQuantity, removeFromCart, clearCartState }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
