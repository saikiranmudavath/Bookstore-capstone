import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout, cartCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalogue?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          {/* Logo */}
          <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
            <span className="logo-icon">🤖</span>
            <span className="logo-text">
              <span className="logo-main">BookMind</span>
              <span className="logo-ai">AI</span>
            </span>
          </Link>

          {/* Desktop Search */}
          <form className="navbar-search desktop-only" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="What kind of book are you looking for?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              🔍
            </button>
          </form>

          {/* Desktop Navigation */}
          <div className="navbar-links desktop-only">
            <Link to="/catalogue" className="nav-link">Catalogue</Link>
            <Link to="/categories" className="nav-link">Categories</Link>
            {isAuthenticated && (
              <Link to="/orders" className="nav-link">Orders</Link>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="navbar-actions">
            {isAuthenticated ? (
              <>
                <div className="user-menu desktop-only">
                  <span className="user-greeting">Hi, {user?.name}</span>
                  <button onClick={handleLogout} className="logout-btn">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <Link to="/login" className="nav-link desktop-only">
                Login
              </Link>
            )}
            
            <Link to="/cart" className="cart-link">
              <span className="cart-icon">🛒</span>
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button 
              className="mobile-menu-toggle mobile-only"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu">
            <form className="mobile-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                🔍
              </button>
            </form>
            
            <div className="mobile-links">
              <Link 
                to="/catalogue" 
                className="mobile-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Catalogue
              </Link>
              <Link 
                to="/categories" 
                className="mobile-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Categories
              </Link>
              {isAuthenticated && (
                <Link 
                  to="/orders" 
                  className="mobile-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Orders
                </Link>
              )}
              
              {isAuthenticated ? (
                <>
                  <div className="mobile-user-info">
                    Logged in as {user?.name}
                  </div>
                  <button 
                    onClick={handleLogout} 
                    className="mobile-link mobile-logout"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link 
                  to="/login" 
                  className="mobile-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

// Made with Bob
