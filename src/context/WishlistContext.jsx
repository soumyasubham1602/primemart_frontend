import React, { createContext, useState, useEffect, useContext } from 'react';
import { wishlistService } from '../services/api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [wishlistProductIds, setWishlistProductIds] = useState(new Set());
  const [loading, setLoading] = useState(false);

  const fetchWishlist = async () => {
    if (!user) {
      setWishlist([]);
      setWishlistProductIds(new Set());
      return;
    }
    setLoading(true);
    try {
      const res = await wishlistService.getWishlist();
      setWishlist(res.data);
      setWishlistProductIds(new Set(res.data.map(item => item.productId)));
    } catch (err) {
      console.error("Failed to load wishlist", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, [user]);

  const toggleWishlist = async (productId) => {
    if (!user) throw new Error("Please log in to add items to wishlist.");
    if (wishlistProductIds.has(productId)) {
      await wishlistService.removeFromWishlist(productId);
    } else {
      await wishlistService.addToWishlist(productId);
    }
    await fetchWishlist();
  };

  const isInWishlist = (productId) => wishlistProductIds.has(productId);

  return (
    <WishlistContext.Provider value={{ wishlist, wishlistProductIds, loading, fetchWishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
