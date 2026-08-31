import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const Header = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const isDeliveryPartner = user?.role === 'DELIVERY_PARTNER';

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header style={{
      backgroundColor: 'var(--secondary-color)',
      color: '#ffffff',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: 'var(--shadow-md)'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0.85rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem'
      }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
          <span style={{ color: 'var(--primary-color)' }}>Shop</span>Sphere
        </Link>

        {/* Desktop Search Bar */}
        <form onSubmit={handleSearchSubmit} style={{ flex: 1, maxWidth: '440px', display: 'flex', position: 'relative' }}>
          <input
            type="text"
            placeholder="Search products, brands, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '0.6rem 1rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              outline: 'none',
              fontSize: '0.9rem',
              backgroundColor: 'rgba(255,255,255,0.95)'
            }}
          />
          <button type="submit" style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'var(--primary-color)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--radius-full)',
            padding: '0.35rem 0.85rem',
            fontSize: '0.8rem',
            fontWeight: '600'
          }}>
            Search
          </button>
        </form>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <Link to="/products" style={{ fontSize: '0.95rem', fontWeight: '500' }}>
            Products
          </Link>

          {user && (
            <Link to="/wishlist" style={{ position: 'relative', fontSize: '0.95rem', fontWeight: '500' }}>
              Wishlist
              {wishlist.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-12px',
                  backgroundColor: 'var(--error-color)',
                  color: '#fff',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {wishlist.length}
                </span>
              )}
            </Link>
          )}

          <Link to="/cart" style={{ position: 'relative', fontSize: '0.95rem', fontWeight: '500' }}>
            Cart 🛒
            {cart.itemCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-14px',
                backgroundColor: 'var(--primary-color)',
                color: '#fff',
                fontSize: '0.7rem',
                fontWeight: '700',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {cart.itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {isAdmin() && (
                <Link to="/admin" className="btn btn-sm btn-primary" style={{ borderRadius: 'var(--radius-sm)' }}>
                  Admin Panel
                </Link>
              )}
              {isDeliveryPartner && (
                <Link to="/delivery/dashboard" className="btn btn-sm btn-primary" style={{ backgroundColor: '#f59e0b', borderColor: '#f59e0b', borderRadius: 'var(--radius-sm)' }}>
                  🛵 Delivery Portal
                </Link>
              )}
              {!isAdmin() && !isDeliveryPartner && (
                <>
                  <Link to="/orders" style={{ fontSize: '0.95rem', fontWeight: '500' }}>
                    My Orders
                  </Link>
                  <Link to="/addresses" style={{ fontSize: '0.95rem', fontWeight: '500' }}>
                    Addresses
                  </Link>
                </>
              )}
              <Link to="/profile" style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--primary-color)' }}>
                👤 {user.name?.split(' ')[0]}
              </Link>
              <button onClick={logout} className="btn btn-sm btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Link to="/login" className="btn btn-sm btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>
                Login
              </Link>
              <Link to="/register" className="btn btn-sm btn-primary">
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};
