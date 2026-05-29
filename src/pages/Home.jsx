import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import BookCard from '../components/common/BookCard';
import Button from '../components/common/Button';
import { getFeaturedBooks, getTrendingBooks, getAIRecommendedBooks, categories } from '../data/booksData';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated, getPersonalizedRecommendations } = useApp();
  
  const featuredBooks = getFeaturedBooks().slice(0, 4);
  const trendingBooks = getTrendingBooks().slice(0, 4);
  const aiRecommended = getAIRecommendedBooks().slice(0, 4);
  const personalizedBooks = isAuthenticated ? getPersonalizedRecommendations() : [];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title fade-in">
                Discover Your Next <br/>
                <span className="hero-highlight"> AI-Powered</span>
                <br />
                Learning Journey
              </h1>
              <p className="hero-description fade-in">
                Explore our curated collection of books on AI, Machine Learning, Software Engineering, 
                and Technology. Get personalized recommendations powered by intelligent algorithms.
              </p>
              <div className="hero-actions fade-in">
                <Button 
                  variant="primary" 
                  size="lg"
                  onClick={() => navigate('/catalogue')}
                >
                  Browse Catalogue
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => navigate('/categories')}
                >
                  Explore Categories
                </Button>
              </div>
              <div className="hero-stats fade-in">
                <div className="stat-item">
                  <span className="stat-number">30+</span>
                  <span className="stat-label">Premium Books</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">8</span>
                  <span className="stat-label">Categories</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">AI</span>
                  <span className="stat-label">Powered</span>
                </div>
              </div>
            </div>
            <div className="hero-image fade-in">
              <div className="ai-recommendation-widget">
                <div className="widget-header">
                  <span className="widget-icon">✨</span>
                  <span className="widget-title">AI Recommendations</span>
                </div>
                <div className="recommended-books">
                  {aiRecommended.slice(0, 3).map((book, index) => (
                    <div key={book.id} className="mini-book-card" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="mini-book-info">
                        <h4 className="mini-book-title">{book.title}</h4>
                        <p className="mini-book-author">{book.author}</p>
                      </div>
                      <div className="mini-book-meta">
                        <div className="ai-match">
                          <span className="match-icon">🎯</span>
                          <span className="match-percent">{95 - index * 3}%</span>
                        </div>
                        <div className="mini-rating">
                          <span className="rating-icon">⭐</span>
                          <span className="rating-value">{book.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Search Assistant */}
      <section className="ai-search-section">
        <div className="container">
          <div className="ai-search-card">
            <div className="ai-search-icon">✨</div>
            <div className="ai-search-content">
              <h3 className="ai-search-title">AI Search Assistant</h3>
              <p className="ai-search-description">
                What kind of book are you looking for? Our AI will help you find the perfect match.
              </p>
            </div>
            <div className="ai-search-input-wrapper">
              <input
                type="text"
                placeholder="e.g., 'Books about deep learning for beginners'"
                className="ai-search-input"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value.trim()) {
                    navigate(`/catalogue?search=${encodeURIComponent(e.target.value)}`);
                  }
                }}
              />
              <button className="ai-search-button">Search</button>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Recommendations (if logged in) */}
      {isAuthenticated && personalizedBooks.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">
                <span className="section-icon">✨</span>
                Recommended for You
              </h2>
              <p className="section-subtitle">
                Based on your reading history and preferences
              </p>
            </div>
            <div className="books-grid">
              {personalizedBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Books */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">⭐</span>
              Featured Books
            </h2>
            <Link to="/catalogue" className="section-link">
              View All →
            </Link>
          </div>
          <div className="books-grid">
            {featuredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">📚</span>
              Browse by Category
            </h2>
            <p className="section-subtitle">
              Explore our comprehensive collection across multiple domains
            </p>
          </div>
          <div className="categories-grid">
            {categories.map(category => (
              <Link
                key={category.id}
                to={`/catalogue?category=${category.id}`}
                className="category-card"
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
                <span className="category-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommended */}
      <section className="section ai-picks-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">🤖</span>
              AI Picks for You
            </h2>
            <p className="section-subtitle">
              Handpicked by our intelligent recommendation system
            </p>
          </div>
          <div className="books-grid">
            {aiRecommended.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Books */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="section-icon">🔥</span>
              Trending Now
            </h2>
            <Link to="/catalogue?sort=trending" className="section-link">
              View All →
            </Link>
          </div>
          <div className="books-grid">
            {trendingBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title text-center mb-2xl">
            Why Choose BookMind AI?
          </h2>
          <br></br>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">AI-Powered Recommendations</h3>
              <p className="feature-description">
                Get personalized book suggestions based on your interests and reading history
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3 className="feature-title">Curated Collection</h3>
              <p className="feature-description">
                Handpicked books on AI, ML, and technology from industry experts
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Fast Delivery</h3>
              <p className="feature-description">
                AI-estimated delivery times with reliable shipping partners
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3 className="feature-title">Smart Search</h3>
              <p className="feature-description">
                Find exactly what you need with our intelligent search assistant
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="cta-section">
          <div className="container">
            <div className="cta-card">
              <h2 className="cta-title">Start Your Learning Journey Today</h2>
              <p className="cta-description">
                Join thousands of learners and get personalized AI-powered book recommendations
              </p>
              <Button 
                variant="primary" 
                size="lg"
                onClick={() => navigate('/login')}
              >
                Sign Up Now
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;

// Made with Bob
