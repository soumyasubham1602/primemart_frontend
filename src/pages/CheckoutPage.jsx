import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { addressService, orderService } from '../services/api';
import { AddressCard } from '../components/AddressCard';
import { AddressForm } from '../components/AddressForm';
import { PaymentButton } from '../components/PaymentButton';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const CheckoutPage = () => {
  const { cart, clearCartState } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const [paymentMethod, setPaymentMethod] = useState('RAZORPAY'); // 'RAZORPAY' or 'Cash on Delivery'
  const [placedOrder, setPlacedOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadAddresses = async () => {
    try {
      const res = await addressService.getAddresses();
      setAddresses(res.data);
      if (res.data.length > 0) {
        const defaultAddr = res.data.find(a => a.isDefault) || res.data[0];
        setSelectedAddress(defaultAddr);
      } else {
        setShowNewAddressForm(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  if (!cart || cart.items.length === 0) {
    navigate('/cart');
    return null;
  }

  const shippingCost = cart.totalAmount > 100 ? 0 : 9.99;
  const grandTotal = cart.totalAmount + shippingCost;

  const handleAddNewAddress = async (formData) => {
    try {
      const res = await addressService.addAddress(formData);
      setAddresses([res.data, ...addresses]);
      setSelectedAddress(res.data);
      setShowNewAddressForm(false);
    } catch (err) {
      alert("Failed to save new address");
    }
  };

  const handlePlaceOrder = async (e) => {
    if (e) e.preventDefault();
    if (!selectedAddress) {
      alert("Please select or add a shipping address.");
      return;
    }

    setError('');
    setSubmitting(true);

    const fullAddrString = String.format
      ? `${selectedAddress.fullName}, Phone: ${selectedAddress.phone}, ${selectedAddress.addressLine}, ${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.pincode}, ${selectedAddress.country}`
      : `${selectedAddress.fullName}, Phone: ${selectedAddress.phone}, ${selectedAddress.houseFlatBuilding ? selectedAddress.houseFlatBuilding + ', ' : ''}${selectedAddress.addressLine}, ${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.pincode}`;

    const orderPayload = {
      fullName: selectedAddress.fullName,
      phone: selectedAddress.phone,
      addressLine: selectedAddress.addressLine,
      city: selectedAddress.city,
      state: selectedAddress.state,
      pincode: selectedAddress.pincode,
      country: selectedAddress.country || 'India',
      paymentMethod: paymentMethod
    };

    try {
      const res = await orderService.createOrder(orderPayload);
      const created = res.data;
      clearCartState();

      if (paymentMethod === 'Cash on Delivery') {
        navigate(`/orders/confirmation/${created.id}`, { state: { order: created } });
      } else {
        // Online Razorpay Payment step
        setPlacedOrder(created);
      }
    } catch (err) {
      console.error("Checkout creation failed", err);
      setError(err.response?.data?.message || "Failed to create order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRazorpaySuccess = (paymentData) => {
    navigate(`/orders/confirmation/${placedOrder.id}`, { state: { order: placedOrder } });
  };

  if (loading) return <LoadingSpinner text="Preparing checkout details..." />;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem' }}>Checkout & Payment</h1>

      {error && <div className="alert alert-error">{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2rem', alignItems: 'start' }}>
        {/* Left Column: Address Selection & Payment Option */}
        <div>
          {/* Address Section */}
          <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>1. Select Delivery Address</h3>
              <button
                onClick={() => setShowNewAddressForm(!showNewAddressForm)}
                className="btn btn-sm btn-outline"
                style={{ fontSize: '0.8rem' }}
              >
                {showNewAddressForm ? 'Select Saved Address' : '+ Add New Address'}
              </button>
            </div>

            {showNewAddressForm ? (
              <AddressForm
                onSubmit={handleAddNewAddress}
                onCancel={() => addresses.length > 0 && setShowNewAddressForm(false)}
              />
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
                {addresses.map(addr => (
                  <AddressCard
                    key={addr.id}
                    address={addr}
                    isSelected={selectedAddress?.id === addr.id}
                    onSelect={(a) => setSelectedAddress(a)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Payment Method Selector */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              2. Select Payment Method
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', backgroundColor: paymentMethod === 'RAZORPAY' ? 'var(--primary-light)' : 'transparent' }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="RAZORPAY"
                  checked={paymentMethod === 'RAZORPAY'}
                  onChange={() => setPaymentMethod('RAZORPAY')}
                />
                <div>
                  <strong>💳 Online Payment via Razorpay (Cards, UPI, Netbanking)</strong>
                  <p style={{ fontSize: '0.8rem', color: 'var(--muted-color)' }}>Secure Instant Payment with signature verification.</p>
                </div>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', backgroundColor: paymentMethod === 'Cash on Delivery' ? 'var(--primary-light)' : 'transparent' }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Cash on Delivery"
                  checked={paymentMethod === 'Cash on Delivery'}
                  onChange={() => setPaymentMethod('Cash on Delivery')}
                />
                <div>
                  <strong>💵 Cash on Delivery (COD)</strong>
                  <p style={{ fontSize: '0.8rem', color: 'var(--muted-color)' }}>Pay in cash upon doorstep delivery.</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Summary & Payment CTA */}
        <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '90px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            Order Summary
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '200px', overflowY: 'auto', marginBottom: '1rem' }}>
            {cart.items.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span>{item.productName} (x{item.quantity})</span>
                <strong>${item.subtotal.toFixed(2)}</strong>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal:</span>
              <span>${cart.totalAmount.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Shipping:</span>
              <span>{shippingCost === 0 ? <strong style={{ color: 'var(--success-color)' }}>FREE</strong> : `$${shippingCost.toFixed(2)}`}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
              <strong>Total Payable:</strong>
              <strong style={{ color: 'var(--primary-color)' }}>${grandTotal.toFixed(2)}</strong>
            </div>
          </div>

          {/* Action Buttons */}
          {placedOrder && paymentMethod === 'RAZORPAY' ? (
            <div style={{ marginTop: '1.5rem' }}>
              <PaymentButton
                order={placedOrder}
                onSuccess={handleRazorpaySuccess}
              />
            </div>
          ) : (
            <button
              onClick={handlePlaceOrder}
              disabled={submitting || !selectedAddress}
              className="btn btn-primary btn-block"
              style={{ marginTop: '1.5rem', padding: '0.85rem' }}
            >
              {submitting ? 'Processing Order...' : (paymentMethod === 'RAZORPAY' ? 'Proceed to Razorpay Payment →' : 'Confirm Cash on Delivery Order →')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
