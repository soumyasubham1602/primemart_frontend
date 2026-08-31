import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await orderService.getAllOrders();
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      loadOrders();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update order status");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <LoadingSpinner text="Fetching all customer orders..." />;

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <Link to="/admin" style={{ color: 'var(--primary-color)', fontSize: '0.85rem', fontWeight: '600' }}>← Back to Dashboard</Link>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginTop: '0.25rem' }}>Order Management</h1>
        </div>
      </div>

      <div className="card" style={{ padding: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--border-color)', color: 'var(--muted-color)' }}>
              <th style={{ padding: '0.75rem' }}>Order Number</th>
              <th style={{ padding: '0.75rem' }}>Customer</th>
              <th style={{ padding: '0.75rem' }}>Date</th>
              <th style={{ padding: '0.75rem' }}>Total</th>
              <th style={{ padding: '0.75rem' }}>Payment Method</th>
              <th style={{ padding: '0.75rem' }}>Order Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((ord) => (
              <tr key={ord.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.75rem', fontWeight: '600', color: 'var(--primary-color)' }}>{ord.orderNumber}</td>
                <td style={{ padding: '0.75rem' }}>
                  <strong>{ord.userName}</strong><br />
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted-color)' }}>{ord.userEmail}</span>
                </td>
                <td style={{ padding: '0.75rem' }}>{new Date(ord.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: '0.75rem', fontWeight: '700' }}>${ord.totalAmount.toFixed(2)}</td>
                <td style={{ padding: '0.75rem' }}>{ord.paymentMethod}</td>
                <td style={{ padding: '0.75rem' }}>
                  <select
                    className="form-control"
                    style={{ padding: '0.35rem 0.5rem', fontSize: '0.8rem', fontWeight: '600' }}
                    value={ord.orderStatus}
                    disabled={updatingId === ord.id}
                    onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="SHIPPED">SHIPPED</option>
                    <option value="DELIVERED">DELIVERED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
