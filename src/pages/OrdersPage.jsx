import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { EmptyState } from '../components/EmptyState';

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService.getUserOrders()
      .then((res) => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Fetching your order history..." />;

  if (orders.length === 0) {
    return (
      <EmptyState
        title="No Orders Placed Yet"
        description="Looks like you haven't placed any orders with ShopSphere yet."
        actionText="Explore Products"
        actionLink="/products"
      />
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'DELIVERED': return <span className="badge badge-success">Delivered</span>;
      case 'SHIPPED': return <span className="badge badge-primary">Shipped</span>;
      case 'CONFIRMED': return <span className="badge badge-warning">Confirmed</span>;
      case 'CANCELLED': return <span className="badge badge-danger">Cancelled</span>;
      default: return <span className="badge badge-warning">Pending</span>;
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--text-color)' }}>
        My Order History
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {orders.map((order) => (
          <div key={order.id} className="card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)' }}>Order No: </span>
                <strong style={{ fontSize: '1rem', color: 'var(--primary-color)' }}>{order.orderNumber}</strong>
                <span style={{ margin: '0 0.5rem', color: 'var(--border-color)' }}>|</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)' }}>
                  Placed on: {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div>{getStatusBadge(order.orderStatus)}</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted-color)' }}>
                  Total Items: <strong>{order.items.length}</strong>
                </p>
                <p style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-color)', marginTop: '0.2rem' }}>
                  Total: ${order.totalAmount.toFixed(2)}
                </p>
              </div>

              <Link to={`/orders/${order.id}`} className="btn btn-sm btn-outline">
                View Order Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
