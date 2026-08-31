import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderService, deliveryService } from '../services/api';
import { OrderTimeline } from '../components/OrderTimeline';
import { LocationMap } from '../components/LocationMap';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const TrackOrderPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [delivery, setDelivery] = useState(null);
  const [latestLocation, setLatestLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrderAndTracking = async () => {
    try {
      const orderRes = await orderService.getOrderById(id);
      setOrder(orderRes.data);

      try {
        const delRes = await deliveryService.getDeliveryByOrderId(id);
        setDelivery(delRes.data);
      } catch (err) {
        setDelivery(null);
      }

      try {
        const locRes = await deliveryService.getLatestLocation(id);
        setLatestLocation(locRes.data);
      } catch (err) {
        setLatestLocation(null);
      }
    } catch (err) {
      console.error("Failed to fetch order tracking", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderAndTracking();

    // Auto-poll live location every 10 seconds if order is active
    const interval = setInterval(() => {
      if (order && (order.orderStatus === 'OUT_FOR_DELIVERY' || order.orderStatus === 'SHIPPED')) {
        deliveryService.getLatestLocation(id)
          .then(res => setLatestLocation(res.data))
          .catch(console.error);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [id]);

  if (loading) return <LoadingSpinner text="Fetching live order status..." />;
  if (!order) return <div style={{ textAlign: 'center', padding: '4rem' }}>Order details not found.</div>;

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1rem' }}>
        <Link to={`/orders/${id}`} style={{ color: 'var(--primary-color)', fontWeight: '600', fontSize: '0.9rem' }}>
          ← Back to Order Details
        </Link>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '800' }}>Tracking Order #{order.orderNumber}</h1>
            <span style={{ fontSize: '0.85rem', color: 'var(--muted-color)' }}>
              Placed on {new Date(order.createdAt).toLocaleDateString()}
            </span>
          </div>

          <span className="badge badge-primary" style={{ fontSize: '0.95rem', padding: '0.4rem 0.8rem' }}>
            {order.orderStatus}
          </span>
        </div>

        {/* Visual Timeline Component */}
        <OrderTimeline orderStatus={order.orderStatus} paymentStatus={order.paymentStatus} />

        {/* Delivery Partner Details */}
        {delivery && (
          <div style={{ backgroundColor: 'var(--primary-light)', padding: '1.25rem', borderRadius: 'var(--radius-md)', margin: '1.5rem 0', border: '1px solid rgba(37,99,235,0.2)' }}>
            <h4 style={{ fontWeight: '700', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>
              🛵 Assigned Delivery Partner
            </h4>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-color)' }}>
              Name: <strong>{delivery.deliveryPartnerName}</strong><br />
              Contact: <strong>{delivery.deliveryPartnerPhone}</strong><br />
              Delivery Status: <span className="badge badge-warning">{delivery.deliveryStatus}</span>
            </p>
          </div>
        )}

        {/* Live Map Display */}
        {latestLocation ? (
          <div>
            <h4 style={{ fontWeight: '700', marginBottom: '0.5rem' }}>Live Delivery Location</h4>
            <LocationMap latitude={latestLocation.latitude} longitude={latestLocation.longitude} label={`Delivery Partner Live GPS (${new Date(latestLocation.timestamp).toLocaleTimeString()})`} />
          </div>
        ) : (
          delivery && (
            <div style={{ backgroundColor: 'var(--background-color)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'var(--muted-color)', margin: '1.5rem 0' }}>
              📍 Live GPS tracking will activate once the partner starts delivery sharing.
            </div>
          )
        )}
      </div>
    </div>
  );
};
