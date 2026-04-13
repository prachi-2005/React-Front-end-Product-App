import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Checkout() {
  const { cartItems, totalPrice, totalItems, clearCart } = useCart();
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    payment: 'cod',
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errs.email = 'Enter a valid email';
    if (!form.address.trim()) errs.address = 'Address is required';
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <section className="checkout-page">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <p>
            Thank you, <strong>{form.name}</strong>! Your order has been
            confirmed.
          </p>
          <p>A confirmation email will be sent to <strong>{form.email}</strong>.</p>
          <p className="payment-note">
            Payment Method:{' '}
            {form.payment === 'cod' ? 'Cash on Delivery' : 'Card Payment'}
          </p>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="checkout-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Nothing to checkout</h2>
          <p>Your cart is empty. Add some books first!</p>
          <Link to="/" className="btn btn-primary">
            Browse Books
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <div className="page-header">
        <h1>Checkout</h1>
        <p className="subtitle">Complete your order</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="address">Shipping Address</label>
            <textarea
              id="address"
              name="address"
              rows="3"
              value={form.address}
              onChange={handleChange}
              placeholder="123 Main Street, City, State, PIN"
              className={errors.address ? 'input-error' : ''}
            />
            {errors.address && (
              <span className="error-msg">{errors.address}</span>
            )}
          </div>

          <div className="form-group">
            <label>Payment Method</label>
            <div className="payment-options">
              <label className={`payment-option ${form.payment === 'cod' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={form.payment === 'cod'}
                  onChange={handleChange}
                />
                <span className="payment-label">💵 Cash on Delivery</span>
              </label>
              <label className={`payment-option ${form.payment === 'card' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={form.payment === 'card'}
                  onChange={handleChange}
                />
                <span className="payment-label">💳 Card Payment</span>
              </label>
            </div>
          </div>

          <button type="submit" className="btn btn-place-order">
            Place Order — ₹{totalPrice}
          </button>
        </form>

        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="checkout-items-list">
            {cartItems.map((item) => (
              <div className="checkout-item" key={item.id}>
                <div className="checkout-item-img">
                  {item.cover ? (
                    <img src={item.cover} alt={item.title} />
                  ) : (
                    <div className="mini-placeholder">📖</div>
                  )}
                </div>
                <div className="checkout-item-info">
                  <p className="checkout-item-title">{item.title}</p>
                  <p className="checkout-item-qty">
                    Qty: {item.quantity} × ₹{item.price}
                  </p>
                </div>
                <p className="checkout-item-subtotal">
                  ₹{item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row summary-total">
            <span>Total ({totalItems} items)</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
