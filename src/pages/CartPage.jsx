import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { EmptyState } from '../components/EmptyState';

export const CartPage = () => {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (!cart || cart.items.length === 0) {
    return (
      <EmptyState
        title="Your Shopping Cart is Empty"
        description="Explore our collection and add your favorite items to your cart."
        actionText="Start Shopping"
        actionLink="/products"
      />
    );
  }

  const shippingCost = cart.totalAmount > 100 ? 0 : 9.99;
  const grandTotal = cart.totalAmount + shippingCost;

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--text-color)' }}>
        Shopping Cart ({cart.itemCount} items)
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
        {/* Cart Items List */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {cart.items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr auto auto',
                  gap: '1.25rem',
                  alignItems: 'center',
                  paddingBottom: '1.25rem',
                  borderBottom: '1px solid var(--border-color)'
                }}
              >
                {/* Image */}
                <img
                  src={item.imageUrl || 'https://via.placeholder.com/80'}
                  alt={item.productName}
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                />

                {/* Details */}
                <div>
                  <Link to={`/products/${item.productId}`} style={{ fontWeight: '600', fontSize: '1rem', color: 'var(--text-color)' }}>
                    {item.productName}
                  </Link>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted-color)', marginTop: '0.2rem' }}>
                    Unit Price: ${item.price.toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{ fontSize: '0.8rem', color: 'var(--error-color)', marginTop: '0.5rem', fontWeight: '600' }}
                  >
                    Remove
                  </button>
                </div>

                {/* Quantity Controls */}
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{ padding: '0.25rem 0.6rem', fontSize: '1rem', fontWeight: 'bold' }}
                  >
                    -
                  </button>
                  <span style={{ padding: '0.25rem 0.6rem', fontWeight: '600', fontSize: '0.9rem' }}>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{ padding: '0.25rem 0.6rem', fontSize: '1rem', fontWeight: 'bold' }}
                  >
                    +
                  </button>
                </div>

                {/* Subtotal */}
                <div style={{ textAlign: 'right', fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-color)' }}>
                  ${item.subtotal.toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
            <Link to="/products" className="btn btn-outline">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary Card */}
        <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '90px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            Order Summary
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal:</span>
              <strong>${cart.totalAmount.toFixed(2)}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Shipping:</span>
              <span>{shippingCost === 0 ? <strong style={{ color: 'var(--success-color)' }}>FREE</strong> : `$${shippingCost.toFixed(2)}`}</span>
            </div>

            {shippingCost > 0 && (
              <p style={{ fontSize: '0.75rem', color: 'var(--muted-color)' }}>
                Add ${(100 - cart.totalAmount).toFixed(2)} more for FREE Shipping!
              </p>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem', fontSize: '1.15rem' }}>
              <strong>Total:</strong>
              <strong style={{ color: 'var(--primary-color)' }}>${grandTotal.toFixed(2)}</strong>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="btn btn-primary btn-block"
            style={{ padding: '0.85rem' }}
          >
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
};
