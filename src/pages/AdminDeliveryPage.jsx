import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { deliveryService, orderService, adminService } from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const AdminDeliveryPage = () => {
  const [orders, setOrders] = useState([]);
  const [partners, setPartners] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedOrder, setSelectedOrder] = useState('');
  const [selectedPartner, setSelectedPartner] = useState('');
  const [assigning, setAssigning] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [ordRes, partRes, delRes] = await Promise.all([
        orderService.getAllOrders(),
        adminService.getDeliveryPartners(),
        deliveryService.getAllDeliveries()
      ]);
      setOrders(ordRes.data);
      setPartners(partRes.data);
      setDeliveries(delRes.data);
      if (ordRes.data.length > 0) setSelectedOrder(ordRes.data[0].id.toString());
      if (partRes.data.length > 0) setSelectedPartner(partRes.data[0].id.toString());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!selectedOrder || !selectedPartner) return;
    setAssigning(true);
    try {
      await deliveryService.assignDeliveryPartner(parseInt(selectedOrder, 10), parseInt(selectedPartner, 10));
      alert("Delivery partner assigned successfully!");
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to assign delivery partner");
    } finally {
      setAssigning(false);
    }
  };

  if (loading) return <LoadingSpinner text="Fetching delivery data..." />;

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <Link to="/admin" style={{ color: 'var(--primary-color)', fontSize: '0.85rem', fontWeight: '600' }}>← Back to Dashboard</Link>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginTop: '0.25rem' }}>Delivery Assignment & Dispatch</h1>
        </div>
      </div>

      {/* Assignment Card Form */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '1rem' }}>Assign Delivery Partner</h3>
        <form onSubmit={handleAssign} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Select Order</label>
            <select className="form-control" value={selectedOrder} onChange={(e) => setSelectedOrder(e.target.value)}>
              {orders.map(o => (
                <option key={o.id} value={o.id}>
                  Order #{o.orderNumber} - {o.userName} (${o.totalAmount.toFixed(2)}) [{o.orderStatus}]
                </option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Select Delivery Partner</label>
            <select className="form-control" value={selectedPartner} onChange={(e) => setSelectedPartner(e.target.value)}>
              {partners.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.phone})</option>
              ))}
            </select>
          </div>

          <button type="submit" disabled={assigning || partners.length === 0} className="btn btn-primary">
            {assigning ? 'Assigning...' : 'Assign Partner'}
          </button>
        </form>
      </div>

      {/* Delivery Assignments List */}
      <div className="card" style={{ padding: '1rem', overflowX: 'auto' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: '700', padding: '0.5rem 0.75rem 1rem' }}>Current Assignments</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--border-color)', color: 'var(--muted-color)' }}>
              <th style={{ padding: '0.75rem' }}>Order Number</th>
              <th style={{ padding: '0.75rem' }}>Delivery Partner</th>
              <th style={{ padding: '0.75rem' }}>Phone</th>
              <th style={{ padding: '0.75rem' }}>Status</th>
              <th style={{ padding: '0.75rem' }}>Assigned Date</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map(d => (
              <tr key={d.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.75rem', fontWeight: '600', color: 'var(--primary-color)' }}>{d.orderNumber}</td>
                <td style={{ padding: '0.75rem', fontWeight: '600' }}>{d.deliveryPartnerName}</td>
                <td style={{ padding: '0.75rem' }}>{d.deliveryPartnerPhone}</td>
                <td style={{ padding: '0.75rem' }}>
                  <span className="badge badge-warning">{d.deliveryStatus}</span>
                </td>
                <td style={{ padding: '0.75rem' }}>{new Date(d.assignedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
