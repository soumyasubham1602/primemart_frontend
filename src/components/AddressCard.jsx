import React from 'react';

export const AddressCard = ({ address, onSelect, onEdit, onDelete, onSetDefault, isSelected }) => {
  return (
    <div className="card" style={{
      padding: '1.25rem',
      position: 'relative',
      border: isSelected ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
      backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--surface-color)',
      transition: 'var(--transition-fast)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <strong style={{ fontSize: '1.05rem' }}>{address.fullName}</strong>
          <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
            {address.addressType || 'HOME'}
          </span>
          {address.isDefault && (
            <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
              Default
            </span>
          )}
        </div>

        {onSelect && (
          <button
            onClick={() => onSelect(address)}
            className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-outline'}`}
          >
            {isSelected ? '✓ Selected' : 'Select'}
          </button>
        )}
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--muted-color)', marginBottom: '0.5rem' }}>
        📞 Phone: {address.phone}
      </p>

      <p style={{ fontSize: '0.9rem', color: 'var(--text-color)', lineHeight: '1.4', marginBottom: '1rem' }}>
        {address.houseFlatBuilding && `${address.houseFlatBuilding}, `}
        {address.street && `${address.street}, `}
        {address.area && `${address.area}, `}
        {address.addressLine}<br />
        {address.city}, {address.state} - {address.pincode}
        {address.landmark && <><br /><span style={{ fontSize: '0.8rem', color: 'var(--muted-color)' }}>Landmark: {address.landmark}</span></>}
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', fontSize: '0.8rem' }}>
        {!address.isDefault && onSetDefault && (
          <button onClick={() => onSetDefault(address.id)} style={{ color: 'var(--primary-color)', fontWeight: '600' }}>
            Set as Default
          </button>
        )}
        {onEdit && (
          <button onClick={() => onEdit(address)} style={{ color: 'var(--text-color)', fontWeight: '600', marginLeft: address.isDefault ? '0' : 'auto' }}>
            Edit
          </button>
        )}
        {onDelete && (
          <button onClick={() => onDelete(address.id)} style={{ color: 'var(--error-color)', fontWeight: '600', marginLeft: onEdit ? '0.75rem' : 'auto' }}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
};
