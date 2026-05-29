import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Button from '../components/common/Button';
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateCartQuantity, removeFromCart, getCartTotal, getCartSavings } = useApp();

  const total = getCartTotal();
  const savings = getCartSavings();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2 className="empty-cart-title">Your cart is empty</h2>
            <p className="empty-cart-description">
              Looks like you haven't added any books yet. Start exploring!
            </p>
            <Button variant="primary" size="lg" onClick={() => navigate('/catalogue')}>
              Browse Books
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-title">Shopping Cart</h1>
        <p className="cart-subtitle">{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>

        <div className="cart-content">
          {/* Cart Items */}
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-item-image" />
                
                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.title}</h3>
                  <p className="cart-item-author">by {item.author}</p>
                  <div className="cart-item-tags">
                    {item.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="cart-item-tag">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="cart-item-quantity">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      −
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-price">
                  <div className="item-price-current">${(item.price * item.quantity).toFixed(2)}</div>
                  {item.originalPrice > item.price && (
                    <div className="item-price-original">
                      ${(item.originalPrice * item.quantity).toFixed(2)}
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="cart-item-remove"
                  aria-label="Remove item"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${(total + savings).toFixed(2)}</span>
            </div>
            
            {savings > 0 && (
              <div className="summary-row savings">
                <span>Savings:</span>
                <span>-${savings.toFixed(2)}</span>
              </div>
            )}
            
            <div className="summary-row">
              <span>Shipping:</span>
              <span className="free-shipping">FREE</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            {savings > 0 && (
              <div className="savings-badge">
                🎉 You're saving ${savings.toFixed(2)}!
              </div>
            )}

            <Button 
              variant="primary" 
              size="lg" 
              fullWidth
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </Button>

            <Button 
              variant="outline" 
              size="md" 
              fullWidth
              onClick={() => navigate('/catalogue')}
            >
              Continue Shopping
            </Button>

            <div className="trust-badges">
              <div className="trust-badge">
                <span className="trust-icon">🔒</span>
                <span className="trust-text">Secure Checkout</span>
              </div>
              <div className="trust-badge">
                <span className="trust-icon">🚚</span>
                <span className="trust-text">Free Shipping</span>
              </div>
              <div className="trust-badge">
                <span className="trust-icon">↩️</span>
                <span className="trust-text">Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

// Made with Bob
