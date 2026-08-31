import React from 'react';

export const OrderTimeline = ({ orderStatus, paymentStatus }) => {
  const steps = [
    { key: 'PLACED', label: 'Order Placed' },
    { key: 'PAID', label: 'Payment Confirmed' },
    { key: 'CONFIRMED', label: 'Order Confirmed' },
    { key: 'PREPARING', label: 'Preparing' },
    { key: 'SHIPPED', label: 'Shipped' },
    { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery' },
    { key: 'DELIVERED', label: 'Delivered' }
  ];

  const getStepStatus = (stepKey, index) => {
    if (orderStatus === 'CANCELLED') return 'cancelled';

    // Map orderStatus to current active index
    const statusMap = {
      'PENDING': paymentStatus === 'PAID' ? 1 : 0,
      'CONFIRMED': 2,
      'PREPARING': 3,
      'SHIPPED': 4,
      'OUT_FOR_DELIVERY': 5,
      'DELIVERED': 6
    };

    const currentIndex = statusMap[orderStatus] ?? 0;

    if (index < currentIndex) return 'completed';
    if (index === currentIndex) return 'current';
    return 'upcoming';
  };

  return (
    <div style={{ margin: '1.5rem 0', padding: '1.25rem', backgroundColor: 'var(--surface-color)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
      <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.25rem' }}>Order Timeline</h4>

      <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {steps.map((step, idx) => {
          const status = getStepStatus(step.key, idx);
          let symbol = '○';
          let color = 'var(--muted-color)';
          let bgColor = 'var(--background-color)';

          if (status === 'completed') {
            symbol = '✓';
            color = 'var(--success-color)';
            bgColor = '#d1fae5';
          } else if (status === 'current') {
            symbol = '●';
            color = 'var(--primary-color)';
            bgColor = 'var(--primary-light)';
          } else if (status === 'cancelled') {
            symbol = '✕';
            color = 'var(--error-color)';
            bgColor = '#fee2e2';
          }

          return (
            <div key={step.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '85px', textAlign: 'center', flex: 1 }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: bgColor,
                color: color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '0.9rem',
                marginBottom: '0.5rem',
                border: `2px solid ${color}`
              }}>
                {symbol}
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: status === 'current' ? '700' : '500', color: status === 'current' ? 'var(--text-color)' : 'var(--muted-color)' }}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
