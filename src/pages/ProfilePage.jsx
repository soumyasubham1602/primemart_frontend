import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem' }}>My Account Profile</h1>

      <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', color: '#fff', fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{user?.name}</h2>
            <span className="badge badge-primary">{user?.role}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.95rem' }}>
          <div>
            <span style={{ color: 'var(--muted-color)' }}>Email Address:</span>
            <p style={{ fontWeight: '600' }}>{user?.email}</p>
          </div>
          <div>
            <span style={{ color: 'var(--muted-color)' }}>Phone Number:</span>
            <p style={{ fontWeight: '600' }}>{user?.phone || 'Not provided'}</p>
          </div>
        </div>
      </div>

      {/* Account Navigation Quick Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
        <Link to="/orders" className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📦</div>
          <h3 style={{ fontSize: '1rem', fontWeight: '700' }}>My Orders</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted-color)' }}>Track & view purchase history</p>
        </Link>

        <Link to="/addresses" className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📍</div>
          <h3 style={{ fontSize: '1rem', fontWeight: '700' }}>Address Book</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted-color)' }}>Manage shipping addresses</p>
        </Link>

        <Link to="/wishlist" className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>♥</div>
          <h3 style={{ fontSize: '1rem', fontWeight: '700' }}>My Wishlist</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted-color)' }}>Saved items</p>
        </Link>
      </div>
    </div>
  );
};
