import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { deliveryService } from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const DeliveryOrdersPage = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const loadDeliveries = async () => {
    setLoading(true);
    try {
      const res = await deliveryService.getAssignedDeliveries();
      setDeliveries(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDeliveries();
  }, []);

  const handleStatusChange = async (deliveryId, status) => {
    setUpdatingId(deliveryId);
    try {
      await deliveryService.updateDeliveryStatus(deliveryId, status);
      loadDeliveries();
    } catch (err) {
      alert("Failed to update delivery status");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <LoadingSpinner text="Fetching assigned deliveries..." />;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <Link to="/delivery/dashboard" style={{ color: 'var(--primary-color)', fontSize: '0.85rem', fontWeight: '600' }}>← Back to Delivery Console</Link>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginTop: '0.25rem' }}>Assigned Delivery Orders</h1>
        </div>
      </div>

      <div className="card" style={{ padding: '1rem', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--border-color)', color: 'var(--muted-color)' }}>
              <th style={{ padding: '0.75rem' }}>Order #</th>
              <th style={{ padding: '0.75rem' }}>Destination Address</th>
              <th style={{ padding: '0.75rem' }}>Assigned At</th>
              <th style={{ padding: '0.75rem' }}>Delivery Status</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map(d => (
              <tr key={d.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.75rem', fontWeight: '600', color: 'var(--primary-color)' }}>{d.orderNumber}</td>
                <td style={{ padding: '0.75rem' }}>{d.shippingAddress}</td>
                <td style={{ padding: '0.75rem' }}>{new Date(d.assignedAt).toLocaleString()}</td>
                <td style={{ padding: '0.75rem' }}>
                  <select
                    className="form-control"
                    style={{ padding: '0.35rem 0.5rem', fontSize: '0.8rem', fontWeight: '600' }}
                    value={d.deliveryStatus}
                    disabled={updatingId === d.id}
                    onChange={(e) => handleStatusChange(d.id, e.target.value)}
                  >
                    <option value="ASSIGNED">ASSIGNED</option>
                    <option value="ACCEPTED">ACCEPTED</option>
                    <option value="PICKED_UP">PICKED_UP</option>
                    <option value="OUT_FOR_DELIVERY">OUT_FOR_DELIVERY</option>
                    <option value="DELIVERED">DELIVERED</option>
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
