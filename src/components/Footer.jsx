import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--secondary-color)',
      color: 'var(--muted-color)',
      padding: '3rem 1.5rem 1.5rem',
      marginTop: 'auto',
      borderTop: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        <div>
          <h3 style={{ color: '#ffffff', fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: '700' }}>
            ShopSphere
          </h3>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
            A modern e-commerce shopping platform built with React, Spring Boot, Spring Security, and MySQL database.
          </p>
        </div>

        <div>
          <h4 style={{ color: '#ffffff', fontSize: '1rem', marginBottom: '0.75rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
            <li><Link to="/products" style={{ color: 'inherit' }}>All Products</Link></li>
            <li><Link to="/cart" style={{ color: 'inherit' }}>Shopping Cart</Link></li>
            <li><Link to="/wishlist" style={{ color: 'inherit' }}>Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#ffffff', fontSize: '1rem', marginBottom: '0.75rem' }}>Customer Care</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
            <li><Link to="/orders" style={{ color: 'inherit' }}>Track Orders</Link></li>
            <li><a href="#privacy" style={{ color: 'inherit' }}>Privacy Policy</a></li>
            <li><a href="#terms" style={{ color: 'inherit' }}>Terms & Conditions</a></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#ffffff', fontSize: '1rem', marginBottom: '0.75rem' }}>Tech Stack</h4>
          <p style={{ fontSize: '0.85rem', lineHeight: '1.6' }}>
            Frontend: React + Plain CSS<br />
            Backend: Java Spring Boot + JPA<br />
            Auth: Spring Security + JWT<br />
            Database: MySQL
          </p>
        </div>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        paddingTop: '1.5rem',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        textAlign: 'center',
        fontSize: '0.85rem'
      }}>
        © {new Date().getFullYear()} ShopSphere Inc. All rights reserved. Fresher Portfolio Project.
      </div>
    </footer>
  );
};
