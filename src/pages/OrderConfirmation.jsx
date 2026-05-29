import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Button from '../components/common/Button';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { orders } = useApp();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const foundOrder = orders.find(o => o.id === id);
    if (foundOrder) {
      setOrder(foundOrder);
    }
  }, [id, orders]);

  return (
    <div className="order-confirmation-page">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirmation-icon">✓</div>
          <h1 className="confirmation-title">Order Confirmed!</h1>
          <p className="confirmation-message">
            Thank you for your order. Your books are on their way!
          </p>
          
          <div className="order-info-box">
            <div className="info-row">
              <span className="info-label">Order Number:</span>
              <span className="info-value">#{id}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Estimated Delivery:</span>
              <span className="info-value">3-5 business days</span>
            </div>
            {order && order.pointsEarned > 0 && (
              <div className="info-row points-highlight">
                <span className="info-label">Reward Points Earned:</span>
                <span className="info-value points-value">
                  <span className="points-icon">✨</span>
                  {order.pointsEarned} points
                </span>
              </div>
            )}
          </div>

          <div className="confirmation-message-box">
            <p className="message-icon">📧</p>
            <p className="message-text">
              A confirmation email has been sent to your email address with order details and tracking information.
            </p>
          </div>

          <div className="confirmation-actions">
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => navigate('/orders')}
            >
              View Order History
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigate('/catalogue')}
            >
              Continue Shopping
            </Button>
          </div>

          <div className="confirmation-features">
            <div className="feature-item">
              <span className="feature-icon">🚚</span>
              <span className="feature-text">Free Shipping</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📦</span>
              <span className="feature-text">Track Your Order</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">↩️</span>
              <span className="feature-text">Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;

// Made with Bob
