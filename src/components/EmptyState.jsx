import React from 'react';
import { Link } from 'react-router-dom';

export const EmptyState = ({ title = "No items found", description = "Try searching or browsing our products.", actionText = "Browse Products", actionLink = "/products" }) => {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--surface-color)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', margin: '2rem 0' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
      <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem', color: 'var(--text-color)' }}>{title}</h3>
      <p style={{ color: 'var(--muted-color)', marginBottom: '1.5rem', maxWidth: '400px', margin: '0 auto 1.5rem' }}>{description}</p>
      {actionText && actionLink && (
        <Link to={actionLink} className="btn btn-primary">
          {actionText}
        </Link>
      )}
    </div>
  );
};
