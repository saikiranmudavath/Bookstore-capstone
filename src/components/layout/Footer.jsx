import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { showNotification } = useApp();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      showNotification('Please enter a valid email address', 'error');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      // Store subscription in localStorage
      const subscriptions = JSON.parse(localStorage.getItem('newsletterSubscriptions') || '[]');
      
      if (subscriptions.includes(email)) {
        showNotification('You are already subscribed!', 'info');
      } else {
        subscriptions.push(email);
        localStorage.setItem('newsletterSubscriptions', JSON.stringify(subscriptions));
        showNotification('🎉 Successfully subscribed! Check your email for confirmation.', 'success');
        setEmail('');
      }
      
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-section">
            <h3 className="footer-title">
              <span className="footer-logo-icon">🤖</span>
              BookMind AI
            </h3>
            <p className="footer-description">
              Your AI-powered online bookstore for technology, AI, and professional development books. 
              Discover, learn, and grow with curated recommendations.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Twitter">🐦</a>
              <a href="#" className="social-link" aria-label="LinkedIn">💼</a>
              <a href="#" className="social-link" aria-label="GitHub">🐙</a>
              <a href="#" className="social-link" aria-label="Email">📧</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-section-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/catalogue">Browse Catalogue</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
              <li><Link to="/orders">Order History</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-section">
            <h4 className="footer-section-title">Popular Categories</h4>
            <ul className="footer-links">
              <li><Link to="/catalogue?category=ai-ml">AI & Machine Learning</Link></li>
              <li><Link to="/catalogue?category=software-eng">Software Engineering</Link></li>
              <li><Link to="/catalogue?category=system-design">System Design</Link></li>
              <li><Link to="/catalogue?category=leadership">Tech Leadership</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-section">
            <h4 className="footer-section-title">Customer Service</h4>
            <ul className="footer-links">
              <li><a href="#help">Help Center</a></li>
              <li><a href="#shipping">Shipping Info</a></li>
              <li><a href="#returns">Returns & Refunds</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h4 className="newsletter-title">✨ Get AI-Powered Book Recommendations</h4>
              <p className="newsletter-description">
                Subscribe to receive personalized book suggestions and exclusive offers
              </p>
            </div>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                required
              />
              <button
                type="submit"
                className="newsletter-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} BookMind AI. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <span className="separator">•</span>
              <a href="#terms">Terms of Service</a>
              <span className="separator">•</span>
              <a href="#cookies">Cookie Policy</a>
            </div>
          </div>
          <p className="footer-tagline">
            🚀 Powered by AI • Built for Learners • Applied AI Specialist Capstone Project
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// Made with Bob
