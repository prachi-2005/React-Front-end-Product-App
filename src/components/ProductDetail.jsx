import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import books from '../data/books';

export default function ProductDetail() {
  const { id } = useParams();
  const book = books.find((b) => b.id === Number(id));
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!book) {
    return (
      <div className="error-wrapper">
        <h2>Book not found</h2>
        <p>Please go back and select a book from the collection.</p>
        <Link to="/" className="btn btn-primary">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(book);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="product-detail-page">
      <Link to="/" className="back-link">
        ← Back to Collection
      </Link>

      <div className="detail-container">
        <div className="detail-image-section">
          <img
            src={book.coverLarge}
            alt={book.title}
            className="detail-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = book.cover;
            }}
          />
        </div>

        <div className="detail-info-section">
          <h1 className="detail-title">{book.title}</h1>
          <p className="detail-author">by {book.author}</p>

          <div className="detail-meta">
            <span className="meta-badge">📖 ISBN: {book.isbn}</span>
          </div>

          <p className="detail-description">{book.description}</p>

          <div className="detail-price-section">
            <span className="detail-price">₹{book.price}</span>
            <button
              className={`btn btn-add-cart ${added ? 'btn-added' : ''}`}
              onClick={handleAdd}
              disabled={added}
            >
              {added ? '✓ Added to Cart' : '🛒 Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
