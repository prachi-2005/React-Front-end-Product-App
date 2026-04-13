import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, totalItems } =
    useCart();

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any books yet.</p>
          <Link to="/" className="btn btn-primary">
            Browse Books
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="page-header">
        <h1>Shopping Cart</h1>
        <p className="subtitle">
          {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-image">
                {item.cover ? (
                  <img src={item.cover} alt={item.title} />
                ) : (
                  <div className="cart-cover-placeholder">📖</div>
                )}
              </div>

              <div className="cart-item-details">
                <h3>{item.title}</h3>
                <p className="cart-item-author">by {item.author}</p>
                <p className="cart-item-price">₹{item.price}</p>
              </div>

              <div className="cart-item-actions">
                <div className="quantity-control">
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <p className="cart-item-subtotal">
                  ₹{item.price * item.quantity}
                </p>
                <button
                  className="btn-remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal ({totalItems} items)</span>
            <span>₹{totalPrice}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="free-shipping">Free</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>
          <Link to="/checkout" className="btn btn-checkout">
            Proceed to Checkout →
          </Link>
        </div>
      </div>
    </section>
  );
}
