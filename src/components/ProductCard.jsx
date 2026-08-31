import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [adding, setAdding] = useState(false);
  const [msg, setMsg] = useState('');

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    try {
      await addToCart(product.id, 1);
      setMsg('Added!');
      setTimeout(() => setMsg(''), 1500);
    } catch (err) {
      alert(err.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  const handleWishlistToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await toggleWishlist(product.id);
    } catch (err) {
      alert(err.message || 'Failed to update wishlist');
    }
  };

  const isSaved = isInWishlist(product.id);

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      {/* Wishlist Button */}
      <button
        onClick={handleWishlistToggle}
        title={isSaved ? "Remove from wishlist" : "Add to wishlist"}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          zIndex: 10,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '50%',
          width: '34px',
          height: '34px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-sm)',
          fontSize: '1.1rem',
          color: isSaved ? 'var(--error-color)' : 'var(--muted-color)',
          transition: 'var(--transition-fast)'
        }}
      >
        {isSaved ? '♥' : '♡'}
      </button>

      {/* Product Image */}
      <Link to={`/products/${product.id}`} style={{ overflow: 'hidden', borderTopLeftRadius: 'var(--radius-md)', borderTopRightRadius: 'var(--radius-md)' }}>
        <img
          src={product.imageUrl || 'https://via.placeholder.com/300x300?text=ShopSphere'}
          alt={product.name}
          style={{
            width: '100%',
            height: '220px',
            objectFit: 'cover',
            transition: 'transform var(--transition-normal)'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
      </Link>

      {/* Card Content */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted-color)', fontWeight: '600', marginBottom: '0.25rem' }}>
          {product.brand || product.categoryName}
        </div>

        <Link to={`/products/${product.id}`} style={{ fontWeight: '600', fontSize: '1rem', color: 'var(--text-color)', marginBottom: '0.5rem', lineHeight: '1.4' }}>
          {product.name}
        </Link>

        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>★ {product.rating ? product.rating.toFixed(1) : '4.5'}</span>
          <span style={{ color: 'var(--muted-color)', fontSize: '0.75rem' }}>(Reviews)</span>
        </div>

        {/* Price Section */}
        <div style={{ marginTop: 'auto', paddingTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            {product.discountPrice ? (
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                <span style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--primary-color)' }}>
                  ${product.discountPrice.toFixed(2)}
                </span>
                <span style={{ fontSize: '0.85rem', textDecoration: 'line-through', color: 'var(--muted-color)' }}>
                  ${product.price.toFixed(2)}
                </span>
              </div>
            ) : (
              <span style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-color)' }}>
                ${product.price ? product.price.toFixed(2) : '0.00'}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={adding || product.stockQuantity === 0}
            className="btn btn-sm btn-primary"
            style={{ borderRadius: 'var(--radius-sm)' }}
          >
            {product.stockQuantity === 0 ? 'Out of Stock' : msg || (adding ? 'Adding...' : 'Add to Cart')}
          </button>
        </div>
      </div>
    </div>
  );
};
