import React from 'react';

export const LocationMap = ({ latitude, longitude, label = "Delivery Partner Location" }) => {
  if (!latitude || !longitude) {
    return (
      <div style={{ backgroundColor: 'var(--background-color)', padding: '2rem', textAlign: 'center', borderRadius: 'var(--radius-md)', color: 'var(--muted-color)' }}>
        📍 Location coordinates not available yet.
      </div>
    );
  }

  // OpenStreetMap embed URL
  const bboxDelta = 0.01;
  const bbox = `${longitude - bboxDelta},${latitude - bboxDelta},${longitude + bboxDelta},${latitude + bboxDelta}`;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-color)', margin: '1rem 0' }}>
      <div style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--secondary-color)', color: '#fff', fontSize: '0.85rem', fontWeight: '600', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>📍 {label}</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--muted-color)' }}>
          Lat: {latitude.toFixed(4)}, Lng: {longitude.toFixed(4)}
        </span>
      </div>

      <iframe
        title="Delivery Partner Location Map"
        width="100%"
        height="320"
        frameBorder="0"
        scrolling="no"
        marginHeight="0"
        marginWidth="0"
        src={mapSrc}
        style={{ border: 0, display: 'block' }}
      />
    </div>
  );
};
