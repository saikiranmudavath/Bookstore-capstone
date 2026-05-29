import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import BookCard from '../components/common/BookCard';
import Button from '../components/common/Button';
import { getBookById, getRelatedBooks } from '../data/booksData';
import './BookDetails.css';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  
  const book = getBookById(id);
  const relatedBooks = getRelatedBooks(parseInt(id));

  if (!book) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Book not found</h2>
        <Button onClick={() => navigate('/catalogue')}>Back to Catalogue</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(book, quantity);
  };

  const handleBuyNow = () => {
    addToCart(book, quantity);
    navigate('/cart');
  };

  const discount = book.originalPrice > book.price 
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  return (
    <div className="book-details-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <a onClick={() => navigate('/')}>Home</a>
          <span className="breadcrumb-separator">›</span>
          <a onClick={() => navigate('/catalogue')}>Catalogue</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">{book.title}</span>
        </nav>

        {/* Main Content */}
        <div className="book-details-content">
          {/* Left: Image */}
          <div className="book-image-section">
            <div className="book-image-wrapper">
              <img src={book.image} alt={book.title} className="book-image" />
              {discount > 0 && (
                <span className="book-discount-badge">-{discount}%</span>
              )}
              {book.aiRecommended && (
                <span className="book-ai-badge badge badge-ai">✨ AI Pick</span>
              )}
            </div>
          </div>

          {/* Right: Details */}
          <div className="book-info-section">
            <h1 className="book-title">{book.title}</h1>
            <p className="book-author">by <strong>{book.author}</strong></p>

            {/* Rating */}
            <div className="book-rating">
              <span className="rating-stars">
                {'★'.repeat(Math.floor(book.rating))}
                {'☆'.repeat(5 - Math.floor(book.rating))}
              </span>
              <span className="rating-value">{book.rating}</span>
              <span className="rating-reviews">({book.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="book-price-section">
              <div className="price-main">
                <span className="price-current">${book.price.toFixed(2)}</span>
                {book.originalPrice > book.price && (
                  <>
                    <span className="price-original">${book.originalPrice.toFixed(2)}</span>
                    <span className="price-save">Save ${(book.originalPrice - book.price).toFixed(2)}</span>
                  </>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="book-description">
              <h3>About this book</h3>
              <p>{book.description}</p>
            </div>

            {/* Details */}
            <div className="book-meta">
              <div className="meta-item">
                <span className="meta-label">ISBN:</span>
                <span className="meta-value">{book.isbn}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Pages:</span>
                <span className="meta-value">{book.pages}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Publisher:</span>
                <span className="meta-value">{book.publisher}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Language:</span>
                <span className="meta-value">{book.language}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="book-tags">
              {book.tags.map(tag => (
                <span key={tag} className="book-tag">{tag}</span>
              ))}
            </div>

            {/* Delivery Info */}
            {book.inStock && (
              <div className="delivery-info">
                <span className="delivery-icon">🚚</span>
                <div className="delivery-text">
                  <strong>AI-Estimated Delivery:</strong> {book.deliveryDays} days
                  <p className="delivery-subtext">Fast and reliable shipping</p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="book-actions">
              <div className="quantity-selector">
                <label htmlFor="quantity">Quantity:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="quantity-btn"
                  >
                    −
                  </button>
                  <input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="quantity-input"
                  />
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <Button 
                  variant="primary" 
                  size="lg" 
                  fullWidth
                  onClick={handleAddToCart}
                  disabled={!book.inStock}
                >
                  {book.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  fullWidth
                  onClick={handleBuyNow}
                  disabled={!book.inStock}
                >
                  Buy Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <section className="related-books-section">
            <h2 className="section-title">
              <span className="section-icon">💡</span>
              Customers Also Bought
            </h2>
            <div className="related-books-grid">
              {relatedBooks.map(relatedBook => (
                <BookCard key={relatedBook.id} book={relatedBook} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default BookDetails;

// Made with Bob
