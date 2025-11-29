// src/CheckoutPage.jsx
import React, { useState } from 'react';
import { useCart } from './CartContext';
import './App.css';

const CheckoutPage = () => {
  const { state, checkoutOrder } = useCart();
  const { cart, totalAmount } = state;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState(null);
  const [orderId, setOrderId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isPlacing, setIsPlacing] = useState(false);

  const subTotal = totalAmount;
  const gst = Math.round(subTotal * 0.05);
  const deliveryFee = subTotal > 0 ? 30 : 0;
  const grandTotal = subTotal + gst + deliveryFee;

  const validateForm = () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg('Please fill all customer details.');
      return false;
    }
    if (phone.length < 10) {
      setErrorMsg('Please enter a valid mobile number.');
      return false;
    }
    return true;
  };

  const simulateStatusFlow = () => {
    setStatus('Order Confirmed ✅');
    setTimeout(() => setStatus('Restaurant is preparing your food 👨‍🍳'), 2000);
    setTimeout(
      () => setStatus('Delivery partner picked up your order 🚴‍♂️'),
      5000
    );
    setTimeout(() => setStatus('Delivered! Enjoy your meal 😋'), 9000);
  };

  const handlePlaceOrder = async () => {
    setErrorMsg('');

    if (cart.length === 0) {
      setErrorMsg('Your cart is empty. Please add some items.');
      return;
    }

    if (!validateForm()) return;

    setIsPlacing(true);
    setStatus('Placing your order with AWS Lambda… ⏳');

    const result = await checkoutOrder({ name, phone, address });
    setIsPlacing(false);

    if (result.success) {
      setOrderId(result.orderId);
      simulateStatusFlow();
    } else {
      setStatus(null);
      setErrorMsg(result.error || 'Order failed. Please try again.');
    }
  };

  return (
    <div className="page-container">
      <h2 className="section-title">Your Cart & Checkout</h2>

      <div className="checkout-layout">
        {/* LEFT: CART SUMMARY */}
        <div className="checkout-card">
          <h3>🛒 Order Summary</h3>
          {cart.length === 0 ? (
            <p>Your cart is empty. Go back to menu and add items.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="cart-row">
                  <div>
                    <strong>{item.name}</strong> x {item.quantity}
                  </div>
                  <div>₹{item.price * item.quantity}</div>
                </div>
              ))}

              <div className="bill-line">
                <span>Subtotal</span>
                <span>₹{subTotal}</span>
              </div>
              <div className="bill-line">
                <span>GST (5%)</span>
                <span>₹{gst}</span>
              </div>
              <div className="bill-line">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>

              <div className="bill-total">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </>
          )}
        </div>

        {/* RIGHT: CUSTOMER DETAILS + STATUS */}
        <div className="checkout-card">
          <h3>👤 Customer Details</h3>

          <label className="field-label">Name</label>
          <input
            className="text-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
          />

          <label className="field-label">Mobile Number</label>
          <input
            className="text-input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
          />

          <label className="field-label">Delivery Address</label>
          <textarea
            className="text-input"
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Door no, street, area, city"
          />

          {errorMsg && <p className="error-text">{errorMsg}</p>}

          <button
            className="primary-btn full-width"
            onClick={handlePlaceOrder}
            disabled={isPlacing || grandTotal === 0}
          >
            {isPlacing ? 'Placing Order…' : `Place Order (₹${grandTotal})`}
          </button>

          {orderId && (
            <p className="order-id">
              Order ID: <strong>{orderId}</strong>
            </p>
          )}

          {status && <p className="status-text">{status}</p>}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
