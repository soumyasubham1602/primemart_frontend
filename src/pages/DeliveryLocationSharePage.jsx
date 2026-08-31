import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { deliveryService } from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const DeliveryLocationSharePage = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [selectedDeliveryId, setSelectedDeliveryId] = useState('');
  const [isSharing, setIsSharing] = useState(false);
  const [lastCoords, setLastCoords] = useState(null);
  const [logMessages, setLogMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    deliveryService.getAssignedDeliveries()
      .then(res => {
        const active = res.data.filter(d => d.deliveryStatus !== 'DELIVERED');
        setDeliveries(active);
        if (active.length > 0) {
          setSelectedDeliveryId(active[0].id.toString());
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let watchId = null;
    let timer = null;

    if (isSharing && selectedDeliveryId) {
      const sendLocation = (lat, lng) => {
        setLastCoords({ latitude: lat, longitude: lng, timestamp: new Date() });
        deliveryService.recordLocation(selectedDeliveryId, lat, lng)
          .then(() => {
            const msg = `[${new Date().toLocaleTimeString()}] Sent GPS: Lat ${lat.toFixed(4)}, Lng ${lng.toFixed(4)}`;
            setLogMessages(prev => [msg, ...prev.slice(0, 9)]);
          })
          .catch(err => console.error("Failed to post GPS update", err));
      };

      if (navigator.geolocation) {
        // Immediate position fetch
        navigator.geolocation.getCurrentPosition(
          pos => sendLocation(pos.coords.latitude, pos.coords.longitude),
          err => console.warn(err)
        );

        // Continuous timer polling every 10s for stability
        timer = setInterval(() => {
          navigator.geolocation.getCurrentPosition(
            pos => sendLocation(pos.coords.latitude, pos.coords.longitude),
            err => console.warn(err)
          );
        }, 10000);
      } else {
        alert("Geolocation is not supported by your browser.");
        setIsSharing(false);
      }
    }

    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
      if (timer) clearInterval(timer);
    };
  }, [isSharing, selectedDeliveryId]);

  if (loading) return <LoadingSpinner text="Initializing GPS service..." />;

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/delivery/dashboard" style={{ color: 'var(--primary-color)', fontSize: '0.85rem', fontWeight: '600' }}>← Back to Console</Link>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '1.25rem' }}>📍 Live GPS Location Sharing</h1>

        {deliveries.length === 0 ? (
          <p style={{ color: 'var(--muted-color)' }}>No active pending delivery tasks assigned to share location for.</p>
        ) : (
          <div>
            <div className="form-group">
              <label className="form-label">Select Active Delivery Task</label>
              <select
                className="form-control"
                value={selectedDeliveryId}
                disabled={isSharing}
                onChange={(e) => setSelectedDeliveryId(e.target.value)}
              >
                {deliveries.map(d => (
                  <option key={d.id} value={d.id}>
                    Order #{d.orderNumber} - {d.shippingAddress} ({d.deliveryStatus})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem', margin: '1.5rem 0' }}>
              {!isSharing ? (
                <button
                  onClick={() => setIsSharing(true)}
                  className="btn btn-primary btn-block"
                  style={{ padding: '0.85rem' }}
                >
                  ▶ Start Sharing Live Location
                </button>
              ) : (
                <button
                  onClick={() => setIsSharing(false)}
                  className="btn btn-danger btn-block"
                  style={{ padding: '0.85rem' }}
                >
                  ⏹ Stop Sharing Location
                </button>
              )}
            </div>

            {isSharing && (
              <div style={{ backgroundColor: 'var(--primary-light)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem' }}>
                <span className="badge badge-success" style={{ marginBottom: '0.5rem' }}>● LIVE SHARING ACTIVE</span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-color)', marginTop: '0.25rem' }}>
                  GPS coordinates are automatically being updated for customer order tracking every 10 seconds.
                </p>
                {lastCoords && (
                  <div style={{ marginTop: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    Current Coords: Lat {lastCoords.latitude.toFixed(4)}, Lng {lastCoords.longitude.toFixed(4)}
                  </div>
                )}
              </div>
            )}

            {logMessages.length > 0 && (
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '0.5rem' }}>GPS Activity Log</h4>
                <div style={{ backgroundColor: 'var(--secondary-color)', color: '#10b981', padding: '0.75rem', borderRadius: 'var(--radius-sm)', fontFamily: 'monospace', fontSize: '0.8rem', maxHeight: '160px', overflowY: 'auto' }}>
                  {logMessages.map((m, idx) => (
                    <div key={idx}>{m}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
