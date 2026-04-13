import { useState } from 'react';
import { Link } from 'react-router-dom';
import books from '../data/books';

export default function ProductList() {
  const [search, setSearch] = useState('');

  const filtered = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="product-list-page">
      <div className="page-header">
        <h1>Explore Our Collection</h1>
        <p className="subtitle">
          Handpicked bestsellers to fuel your mind
        </p>
      </div>

      <div className="search-container">
        <div className="search-box">
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search by title…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>
              ✕
            </button>
          )}
        </div>
        <p className="result-count">
          {filtered.length} {filtered.length === 1 ? 'book' : 'books'} found
        </p>
      </div>

      <div className="books-grid">
        {filtered.map((book) => (
          <div className="book-card" key={book.id}>
            <div className="book-cover-wrapper">
              <img
                src={book.cover}
                alt={book.title}
                className="book-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML =
                    '<div class="book-cover-placeholder"><span>📖</span></div>';
                }}
              />
            </div>
            <div className="book-info">
              <h3 className="book-title">{book.title}</h3>
              <p className="book-author">by {book.author}</p>
              <p className="book-price">₹{book.price}</p>
              <Link
                to={`/product/${book.id}`}
                className="btn btn-primary"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="no-results">
          <p>No books match "{search}"</p>
        </div>
      )}
    </section>
  );
}
