import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import './Orders.css';

const Orders = () => {
  const navigate = useNavigate();
  const { orders, buyAgain, cancelOrder, isAuthenticated, rewardPoints, loading, getPersonalizedRecommendations } = useApp();
  const recommendations = getPersonalizedRecommendations();

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    const statusLower = status.toLowerCase();
    switch (statusLower) {
      case 'processing':
        return 'status-processing';
      case 'confirmed':
        return 'status-confirmed';
      case 'shipped':
        return 'status-shipped';
      case 'delivered':
        return 'status-delivered';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-processing';
    }
  };

  const canCancelOrder = (order) => {
    if (order.status === 'Cancelled' || order.status === 'Delivered') {
      return false;
    }
    
    const orderDate = new Date(order.orderDate);
    const now = new Date();
    const hoursDiff = (now - orderDate) / (1000 * 60 * 60);
    
    return hoursDiff <= 48;
  };

  const handleCancelOrder = (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      cancelOrder(orderId);
    }
  };

  if (loading) {
    return <Loading fullScreen message="Loading orders..." />;
  }

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="empty-orders">
            <div className="empty-orders-icon">📦</div>
            <h2 className="empty-orders-title">No orders yet</h2>
            <p className="empty-orders-description">
              Start shopping and your orders will appear here
            </p>
            <Button variant="primary" size="lg" onClick={() => navigate('/catalogue')}>
              Start Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-header">
          <div>
            <h1 className="orders-title">Order History</h1>
            <p className="orders-subtitle">View and manage your orders</p>
          </div>
          {rewardPoints > 0 && (
            <div className="reward-points-badge">
              <span className="points-icon">✨</span>
              <div className="points-info">
                <span className="points-label">Reward Points</span>
                <span className="points-value">{rewardPoints}</span>
              </div>
            </div>
          )}
        </div>

        <div className="orders-content">
          {/* Orders List */}
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3 className="order-id">Order #{order.id}</h3>
                    <p className="order-date">{formatDate(order.orderDate)}</p>
                  </div>
                  <div className={`order-status ${getStatusColor(order.status)}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                </div>

                <div className="order-items">
                  {order.items.map(item => (
                    <div key={item.id} className="order-item">
                      <img src={item.image} alt={item.title} className="order-item-image" />
                      <div className="order-item-details">
                        <h4 className="order-item-title">{item.title}</h4>
                        <p className="order-item-author">by {item.author}</p>
                        <p className="order-item-qty">Quantity: {item.quantity}</p>
                      </div>
                      <div className="order-item-price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-summary-info">
                    <div className="order-total">
                      <span>Total:</span>
                      <span className="total-amount">${order.total.toFixed(2)}</span>
                    </div>
                    {order.pointsEarned > 0 && (
                      <div className="points-earned">
                        <span className="points-icon-small">✨</span>
                        <span>{order.pointsEarned} points earned</span>
                      </div>
                    )}
                  </div>
                  <div className="order-actions">
                    {canCancelOrder(order) && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleCancelOrder(order.id)}
                      >
                        Cancel Order
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => buyAgain(order.items)}
                    >
                      🔄 Buy Again
                    </Button>
                  </div>
                </div>

                {order.estimatedDelivery && (
                  <div className="order-delivery">
                    <span className="delivery-icon">🚚</span>
                    <span>Estimated delivery: {formatDate(order.estimatedDelivery)}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Recommendations Sidebar */}
          {recommendations.length > 0 && (
            <aside className="orders-sidebar">
              <div className="recommendations-card">
                <h2 className="recommendations-title">
                  <span className="recommendations-icon">✨</span>
                  Recommended for You
                </h2>
                <p className="recommendations-subtitle">
                  Based on your order history
                </p>
                <div className="recommendations-list">
                  {recommendations.map(book => (
                    <div 
                      key={book.id} 
                      className="recommendation-item"
                      onClick={() => navigate(`/book/${book.id}`)}
                    >
                      <img src={book.image} alt={book.title} className="recommendation-image" />
                      <div className="recommendation-details">
                        <h4 className="recommendation-title">{book.title}</h4>
                        <p className="recommendation-author">{book.author}</p>
                        <p className="recommendation-price">${book.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;

// Made with Bob
