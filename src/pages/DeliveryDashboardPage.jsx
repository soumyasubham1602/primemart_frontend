import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { deliveryService } from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const DeliveryDashboardPage = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    deliveryService.getAssignedDeliveries()
      .then(res => setDeliveries(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading Delivery Portal..." />;

  const activeDeliveries = deliveries.filter(d => d.deliveryStatus !== 'DELIVERED');
  const completedDeliveries = deliveries.filter(d => d.deliveryStatus === 'DELIVERED');

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>🛵 Delivery Partner Portal</h1>
          <p style={{ color: 'var(--muted-color)', fontSize: '0.95rem' }}>Manage your assigned package deliveries and share live GPS location</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/delivery/orders" className="btn btn-primary">📦 My Deliveries</Link>
          <Link to="/delivery/location" className="btn btn-outline" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>
            📍 Live GPS Sharing
          </Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--warning-color)' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)', fontWeight: '600', textTransform: 'uppercase' }}>Active Deliveries</span>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', margin: '0.4rem 0 0' }}>{activeDeliveries.length}</h2>
        </div>

        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--success-color)' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)', fontWeight: '600', textTransform: 'uppercase' }}>Completed Deliveries</span>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', margin: '0.4rem 0 0' }}>{completedDeliveries.length}</h2>
        </div>
      </div>

      <div className="card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Active Tasks</h3>
        {activeDeliveries.length === 0 ? (
          <p style={{ color: 'var(--muted-color)' }}>No active pending deliveries.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activeDeliveries.map(d => (
              <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: 'var(--background-color)', borderRadius: 'var(--radius-sm)' }}>
                <div>
                  <strong style={{ fontSize: '1rem' }}>Order #{d.orderNumber}</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted-color)', marginTop: '0.2rem' }}>{d.shippingAddress}</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span className="badge badge-warning">{d.deliveryStatus}</span>
                  <Link to="/delivery/location" className="btn btn-sm btn-primary">
                    Start Sharing GPS
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
