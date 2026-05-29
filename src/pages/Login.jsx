import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login, signup, loading, isAuthenticated } = useApp();
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Scroll to top when switching between login and signup
  React.useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [isSignup]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error for this field
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (isSignup && !formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (isSignup && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    if (isSignup) {
      signup(formData.name, formData.email, formData.password);
    } else {
      login(formData.email, formData.password);
    }
  };

  if (loading) {
    return <Loading fullScreen message={isSignup ? 'Creating account...' : 'Logging in...'} />;
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-branding">
            <div className="login-logo">
              <span className="logo-icon">🤖</span>
              <span className="logo-text">BookMind AI</span>
            </div>
            <h2 className="login-tagline">Your AI-Powered Learning Companion</h2>
            <ul className="login-features">
              <li>
                <span className="feature-icon">✨</span>
                <span>Personalized AI recommendations</span>
              </li>
              <li>
                <span className="feature-icon">📚</span>
                <span>Curated tech & AI books</span>
              </li>
              <li>
                <span className="feature-icon">🚚</span>
                <span>Fast & reliable delivery</span>
              </li>
              <li>
                <span className="feature-icon">💡</span>
                <span>Smart search & discovery</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-wrapper">
            <h1 className="login-title">
              {isSignup ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="login-subtitle">
              {isSignup 
                ? 'Sign up to get personalized book recommendations' 
                : 'Sign in to continue your learning journey'}
            </p>

            <form onSubmit={handleSubmit} className="login-form">
              {isSignup && (
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  error={errors.name}
                  required
                />
              )}

              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                error={errors.email}
                required
              />

              <Input
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                error={errors.password}
                required
              />

              {isSignup && (
                <Input
                  label="Confirm Password"
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  error={errors.confirmPassword}
                  required
                />
              )}

              <Button type="submit" variant="primary" size="lg" fullWidth>
                {isSignup ? 'Sign Up' : 'Sign In'}
              </Button>
            </form>

            <div className="login-divider">
              <span>or</span>
            </div>

            <button 
              onClick={() => {
                setIsSignup(!isSignup);
                setFormData({ name: '', email: '', password: '', confirmPassword: '' });
                setErrors({});
              }}
              className="login-switch"
            >
              {isSignup 
                ? 'Already have an account? Sign In' 
                : "Don't have an account? Sign Up"}
            </button>

            <p className="login-demo-note">
              💡 <strong>Demo Mode:</strong> Use any email and password (min 6 characters) to {isSignup ? 'sign up' : 'sign in'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

// Made with Bob
