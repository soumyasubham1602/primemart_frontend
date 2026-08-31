import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { orderService } from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const OrderConfirmationPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);

  useEffect(() => {
    if (!order) {
      orderService.getOrderById(id)
        .then((res) => setOrder(res.data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [id, order]);

  if (loading) return <LoadingSpinner text="Fetching order details..." />;
  if (!order) return <div style={{ textAlign: 'center', padding: '4rem' }}>Order details not found.</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <div className="card" style={{ padding: '3rem 2rem' }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: '800', color: 'var(--success-color)', marginBottom: '0.5rem' }}>
          Order Confirmed!
        </h1>
        <p style={{ color: 'var(--muted-color)', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
          Thank you for shopping with ShopSphere. Your order has been placed successfully.
        </p>

        <div style={{ backgroundColor: 'var(--background-color)', padding: '1.25rem', borderRadius: 'var(--radius-md)', display: 'inline-block', marginBottom: '2rem', textAlign: 'left', minWidth: '300px' }}>
          <div style={{ marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--muted-color)' }}>Order Number: </span>
            <strong style={{ color: 'var(--primary-color)' }}>{order.orderNumber}</strong>
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--muted-color)' }}>Status: </span>
            <span className="badge badge-success">{order.orderStatus}</span>
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--muted-color)' }}>Payment Method: </span>
            <strong>{order.paymentMethod}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--muted-color)' }}>Total Amount: </span>
            <strong style={{ fontSize: '1.1rem' }}>${order.totalAmount.toFixed(2)}</strong>
          </div>
        </div>

        {/* Shipping Address */}
        <div style={{ textAlign: 'left', marginBottom: '2rem', backgroundColor: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
          <h4 style={{ fontWeight: '700', marginBottom: '0.5rem' }}>Shipping Address</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted-color)', lineHeight: '1.5' }}>{order.shippingAddress}</p>
        </div>

        {/* Ordered Items Table */}
        <div style={{ textAlign: 'left', marginBottom: '2rem' }}>
          <h4 style={{ fontWeight: '700', marginBottom: '1rem' }}>Items Ordered</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {order.items.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <strong>{item.productName}</strong>
                  <span style={{ color: 'var(--muted-color)', fontSize: '0.85rem', marginLeft: '0.5rem' }}>(x{item.quantity})</span>
                </div>
                <span>${item.subtotal.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/orders" className="btn btn-outline">
            View My Orders
          </Link>
          <Link to="/products" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};
