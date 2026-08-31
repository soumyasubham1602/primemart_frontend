import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderService } from '../services/api';
import { OrderTimeline } from '../components/OrderTimeline';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService.getOrderById(id)
      .then((res) => setOrder(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner text="Fetching order details..." />;
  if (!order) return <div style={{ textAlign: 'center', padding: '4rem' }}>Order not found.</div>;

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <Link to="/orders" style={{ color: 'var(--primary-color)', fontWeight: '600', fontSize: '0.9rem' }}>
          ← Back to Orders
        </Link>
        <Link to={`/orders/${order.id}/track`} className="btn btn-sm btn-primary">
          📍 Track Order Live
        </Link>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Order #{order.orderNumber}</h1>
            <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)' }}>
              Placed on {new Date(order.createdAt).toLocaleString()}
            </span>
          </div>

          <div>
            <span className="badge badge-primary" style={{ fontSize: '0.9rem', padding: '0.4rem 0.8rem' }}>
              {order.orderStatus}
            </span>
          </div>
        </div>

        {/* Visual Timeline Component */}
        <OrderTimeline orderStatus={order.orderStatus} paymentStatus={order.paymentStatus} />

        {/* Info Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', margin: '1.5rem 0' }}>
          <div style={{ backgroundColor: 'var(--background-color)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '0.5rem' }}>Shipping Address</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted-color)', lineHeight: '1.5' }}>{order.shippingAddress}</p>
          </div>

          <div style={{ backgroundColor: 'var(--background-color)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '0.5rem' }}>Payment Info</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-color)' }}>
              Method: <strong>{order.paymentMethod}</strong><br />
              Status: <span style={{ color: order.paymentStatus === 'PAID' ? 'var(--success-color)' : 'var(--warning-color)', fontWeight: '700' }}>{order.paymentStatus}</span>
            </p>
          </div>
        </div>

        {/* Line Items */}
        <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '1rem' }}>Line Items</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          {order.items.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <div>
                <Link to={`/products/${item.productId}`} style={{ fontWeight: '600', color: 'var(--text-color)' }}>
                  {item.productName}
                </Link>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted-color)' }}>
                  ${item.price.toFixed(2)} x {item.quantity}
                </p>
              </div>
              <strong style={{ fontSize: '1rem' }}>${item.subtotal.toFixed(2)}</strong>
            </div>
          ))}
        </div>

        {/* Order Total Summary */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '2px solid var(--border-color)', paddingTop: '1rem' }}>
          <div style={{ width: '240px', fontSize: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Total Amount:</span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--primary-color)' }}>${order.totalAmount.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
