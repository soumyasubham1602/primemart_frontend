import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService, orderService } from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await adminService.getDashboardStats();
      setStats(res.data);
    } catch (err) {
      console.error("Failed to load admin stats", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner text="Loading Admin Dashboard..." />;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Admin Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-color)' }}>Admin Management Console</h1>
          <p style={{ color: 'var(--muted-color)', fontSize: '0.95rem' }}>Store metrics, product catalog, orders, and customer management</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/admin/products" className="btn btn-sm btn-primary">📦 Products Catalog</Link>
          <Link to="/admin/categories" className="btn btn-sm btn-outline">🏷 Categories</Link>
          <Link to="/admin/orders" className="btn btn-sm btn-outline">🛒 Manage Orders</Link>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary-color)' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)', fontWeight: '600', textTransform: 'uppercase' }}>Total Revenue</span>
          <h2 style={{ fontSize: '1.85rem', fontWeight: '800', margin: '0.4rem 0 0', color: 'var(--primary-color)' }}>
            ${stats?.totalRevenue ? stats.totalRevenue.toFixed(2) : '0.00'}
          </h2>
        </div>

        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--success-color)' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)', fontWeight: '600', textTransform: 'uppercase' }}>Total Orders</span>
          <h2 style={{ fontSize: '1.85rem', fontWeight: '800', margin: '0.4rem 0 0', color: 'var(--text-color)' }}>
            {stats?.totalOrders || 0}
          </h2>
        </div>

        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--warning-color)' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)', fontWeight: '600', textTransform: 'uppercase' }}>Registered Customers</span>
          <h2 style={{ fontSize: '1.85rem', fontWeight: '800', margin: '0.4rem 0 0', color: 'var(--text-color)' }}>
            {stats?.totalCustomers || 0}
          </h2>
        </div>

        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #8b5cf6' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)', fontWeight: '600', textTransform: 'uppercase' }}>Active Products</span>
          <h2 style={{ fontSize: '1.85rem', fontWeight: '800', margin: '0.4rem 0 0', color: 'var(--text-color)' }}>
            {stats?.totalProducts || 0}
          </h2>
        </div>
      </div>

      {/* Grid: Recent Orders & Low Stock */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem' }}>
        {/* Recent Orders */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Recent Orders</h3>
            <Link to="/admin/orders" style={{ fontSize: '0.85rem', color: 'var(--primary-color)', fontWeight: '600' }}>View All →</Link>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)', color: 'var(--muted-color)' }}>
                <th style={{ padding: '0.5rem 0' }}>Order No</th>
                <th style={{ padding: '0.5rem 0' }}>Customer</th>
                <th style={{ padding: '0.5rem 0' }}>Total</th>
                <th style={{ padding: '0.5rem 0' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentOrders?.map((ord) => (
                <tr key={ord.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem 0', fontWeight: '600' }}>{ord.orderNumber}</td>
                  <td style={{ padding: '0.75rem 0' }}>{ord.userName}</td>
                  <td style={{ padding: '0.75rem 0', fontWeight: '700' }}>${ord.totalAmount.toFixed(2)}</td>
                  <td style={{ padding: '0.75rem 0' }}>
                    <span className="badge badge-primary">{ord.orderStatus}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Low Stock Alerts */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Low Stock Inventory (&lt; 10)</h3>
            <Link to="/admin/products" style={{ fontSize: '0.85rem', color: 'var(--primary-color)', fontWeight: '600' }}>Manage Stock →</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {stats?.lowStockProducts?.length === 0 ? (
              <p style={{ color: 'var(--muted-color)', fontSize: '0.9rem' }}>All product inventory levels are healthy.</p>
            ) : (
              stats?.lowStockProducts?.map((prod) => (
                <div key={prod.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: 'var(--background-color)', borderRadius: 'var(--radius-sm)' }}>
                  <div>
                    <strong style={{ fontSize: '0.9rem' }}>{prod.name}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--muted-color)' }}>{prod.categoryName}</div>
                  </div>
                  <span className="badge badge-danger">
                    {prod.stockQuantity} remaining
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
