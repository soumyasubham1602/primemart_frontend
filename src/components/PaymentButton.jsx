import React, { useState } from 'react';
import { paymentService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const PaymentButton = ({ order, onSuccess, onError }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    try {
      const resScript = await loadRazorpayScript();
      if (!resScript) {
        alert("Razorpay SDK failed to load. Please check your internet connection.");
        setLoading(false);
        return;
      }

      // Step 1: Create Razorpay Order on Backend
      const orderRes = await paymentService.createRazorpayOrder(order.id);
      const paymentData = orderRes.data;

      const razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_shopsphere_key_id';

      // Step 2: Open Razorpay Modal
      const options = {
        key: razorpayKeyId,
        amount: Math.round(order.totalAmount * 100),
        currency: "INR",
        name: "ShopSphere E-Commerce",
        description: `Payment for Order #${order.orderNumber}`,
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=120&q=80",
        order_id: paymentData.razorpayOrderId,
        handler: async function (response) {
          try {
            // Step 3: Verify Payment Signature on Backend
            const verifyRes = await paymentService.verifyRazorpayPayment({
              orderId: order.id,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature
            });

            if (onSuccess) {
              onSuccess(verifyRes.data);
            } else {
              alert("Payment Verified & Order Confirmed!");
            }
          } catch (err) {
            console.error("Signature verification error", err);
            if (onError) onError(err);
            else alert("Payment verification failed on server.");
          }
        },
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: user?.phone || ''
        },
        theme: {
          color: "#2563eb"
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (err) {
      console.error("Razorpay order creation error", err);
      alert(err.response?.data?.message || "Failed to initiate payment");
      if (onError) onError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className="btn btn-primary btn-block"
      style={{ padding: '0.85rem', backgroundColor: '#0284c7', borderColor: '#0284c7' }}
    >
      💳 {loading ? 'Initializing Razorpay...' : 'PAY WITH RAZORPAY'}
    </button>
  );
};
