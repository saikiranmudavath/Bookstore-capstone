import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Button from './Button';
import './BookCard.css';

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const { addToCart } = useApp();
  
  const discount = book.originalPrice > book.price 
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(book);
  };

  const handleCardClick = () => {
    navigate(`/book/${book.id}`);
  };

  return (
    <div className="book-card fade-in" onClick={handleCardClick}>
      <div className="book-card-image-wrapper">
        <img src={book.image} alt={book.title} className="book-card-image" />
        {discount > 0 && (
          <span className="book-card-discount">-{discount}%</span>
        )}
        {book.aiRecommended && (
          <span className="book-card-ai-badge badge badge-ai">
            ✨ AI Pick
          </span>
        )}
      </div>
      
      <div className="book-card-content">
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">by {book.author}</p>
        
        <div className="book-card-rating">
          <span className="rating-stars">
            {'★'.repeat(Math.floor(book.rating))}
            {'☆'.repeat(5 - Math.floor(book.rating))}
          </span>
          <span className="rating-text">
            {book.rating} ({book.reviews})
          </span>
        </div>
        
        <div className="book-card-price">
          <span className="price-current">${book.price.toFixed(2)}</span>
          {book.originalPrice > book.price && (
            <span className="price-original">${book.originalPrice.toFixed(2)}</span>
          )}
        </div>
        
        {book.inStock ? (
          <div className="book-card-delivery">
            <span className="delivery-icon">🚚</span>
            <span className="delivery-text">
              AI-estimated delivery: {book.deliveryDays} days
            </span>
          </div>
        ) : (
          <div className="book-card-out-of-stock">Out of Stock</div>
        )}
        
        <Button 
          variant="primary" 
          fullWidth 
          onClick={handleAddToCart}
          disabled={!book.inStock}
        >
          {book.inStock ? 'Add to Cart' : 'Unavailable'}
        </Button>
      </div>
    </div>
  );
};

export default BookCard;

// Made with Bob
