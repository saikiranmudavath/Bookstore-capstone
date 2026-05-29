import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, getCartSavings, placeOrder, loading, isAuthenticated, rewardPoints, redeemPoints } = useApp();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pointsToRedeem, setPointsToRedeem] = useState(0);
  const [pointsDiscount, setPointsDiscount] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });
  const [errors, setErrors] = useState({});

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [isAuthenticated, cart, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateStep = (currentStep) => {
    const newErrors = {};

    if (currentStep === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Name is required';
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone is required';
      } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
        newErrors.phone = 'Phone must be 10 digits';
      }
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.state.trim()) newErrors.state = 'State is required';
      if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
      if (!formData.country.trim()) newErrors.country = 'Country is required';
    }

    if (currentStep === 2 && formData.paymentMethod === 'card') {
      if (!formData.cardNumber.trim()) {
        newErrors.cardNumber = 'Card number is required';
      } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Card number must be 16 digits';
      }
      if (!formData.cardName.trim()) newErrors.cardName = 'Cardholder name is required';
      if (!formData.expiryDate.trim()) {
        newErrors.expiryDate = 'Expiry date is required';
      } else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
        newErrors.expiryDate = 'Format: MM/YY';
      }
      if (!formData.cvv.trim()) {
        newErrors.cvv = 'CVV is required';
      } else if (!/^\d{3}$/.test(formData.cvv)) {
        newErrors.cvv = 'CVV must be 3 digits';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleApplyPoints = () => {
    if (pointsToRedeem <= 0) {
      setErrors({ ...errors, points: 'Please enter a valid amount' });
      return;
    }
    if (pointsToRedeem > rewardPoints) {
      setErrors({ ...errors, points: 'Insufficient reward points' });
      return;
    }
    
    const discount = redeemPoints(pointsToRedeem);
    
    if (discount > 0) {
      setPointsDiscount(discount);
      setErrors({ ...errors, points: '' });
      alert(`Applied ${pointsToRedeem} points! Discount: $${discount.toFixed(2)}`);
    } else {
      setErrors({ ...errors, points: 'Could not apply discount' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateStep(step)) {
      setIsProcessing(true);
      try {
        const orderData = {
          ...formData,
          pointsRedeemed: pointsToRedeem,
          pointsDiscount: pointsDiscount
        };
        const order = await placeOrder(orderData);
        setTimeout(() => {
          setIsProcessing(false);
          navigate(`/order-confirmation/${order?.id || 'success'}`);
        }, 1500);
      } catch (error) {
        setIsProcessing(false);
      }
    }
  };

  const total = getCartTotal();
  const savings = getCartSavings();
  const finalTotal = Math.max(0, total - pointsDiscount);
  const pointsToEarn = Math.floor(finalTotal / 10);

  if (loading || isProcessing) {
    return <Loading fullScreen message="Processing your order..." />;
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout-title">Checkout</h1>

        {/* Progress Steps */}
        <div className="checkout-steps">
          <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Shipping</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Payment</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Review</div>
          </div>
        </div>

        <div className="checkout-content">
          {/* Form */}
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Shipping */}
              {step === 1 && (
                <div className="checkout-step-content">
                  <h2 className="step-title">Shipping Information</h2>
                  <div className="form-grid">
                    <Input label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} error={errors.fullName} required />
                    <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} error={errors.email} required />
                    <Input label="Phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} required className="full-width" />
                    <Input label="Address" name="address" value={formData.address} onChange={handleChange} error={errors.address} required className="full-width" />
                    <Input label="City" name="city" value={formData.city} onChange={handleChange} error={errors.city} required />
                    <Input label="State" name="state" value={formData.state} onChange={handleChange} error={errors.state} required />
                    <Input label="ZIP Code" name="zipCode" value={formData.zipCode} onChange={handleChange} error={errors.zipCode} required />
                    <Input label="Country" name="country" value={formData.country} onChange={handleChange} error={errors.country} required />
                  </div>
                  <Button type="button" variant="primary" size="lg" fullWidth onClick={handleNext}>
                    Continue to Payment
                  </Button>
                </div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div className="checkout-step-content">
                  <h2 className="step-title">Payment Method</h2>
                  <div className="payment-methods">
                    <label className={`payment-method ${formData.paymentMethod === 'card' ? 'selected' : ''}`}>
                      <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleChange} />
                      <span className="payment-method-content">
                        <span className="payment-icon">💳</span>
                        <span className="payment-text">Credit/Debit Card</span>
                      </span>
                    </label>
                    <label className={`payment-method ${formData.paymentMethod === 'upi' ? 'selected' : ''}`}>
                      <input type="radio" name="paymentMethod" value="upi" checked={formData.paymentMethod === 'upi'} onChange={handleChange} />
                      <span className="payment-method-content">
                        <span className="payment-icon">📱</span>
                        <span className="payment-text">UPI</span>
                      </span>
                    </label>
                    <label className={`payment-method ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}>
                      <input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === 'cod'} onChange={handleChange} />
                      <span className="payment-method-content">
                        <span className="payment-icon">💵</span>
                        <span className="payment-text">Cash on Delivery</span>
                      </span>
                    </label>
                  </div>
                  {formData.paymentMethod === 'card' && (
                    <div className="form-grid">
                      <Input label="Card Number" name="cardNumber" value={formData.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" error={errors.cardNumber} required className="full-width" />
                      <Input label="Cardholder Name" name="cardName" value={formData.cardName} onChange={handleChange} error={errors.cardName} required className="full-width" />
                      <Input label="Expiry Date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} placeholder="MM/YY" error={errors.expiryDate} required />
                      <Input label="CVV" name="cvv" value={formData.cvv} onChange={handleChange} placeholder="123" error={errors.cvv} required />
                    </div>
                  )}
                  <div className="checkout-actions">
                    <Button type="button" variant="outline" size="lg" onClick={() => setStep(1)} disabled={isProcessing}>Back</Button>
                    <Button type="button" variant="primary" size="lg" onClick={handleNext} disabled={isProcessing}>Review Order</Button>
                  </div>
                </div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div className="checkout-step-content">
                  <h2 className="step-title">Review Your Order</h2>
                  <div className="review-section">
                    <h3>Shipping Address</h3>
                    <p>{formData.fullName}<br />{formData.address}<br />{formData.city}, {formData.state} {formData.zipCode}<br />{formData.country}</p>
                  </div>
                  <div className="review-section">
                    <h3>Payment Method</h3>
                    <p>{formData.paymentMethod === 'card' ? `Card ending in ${formData.cardNumber.slice(-4)}` : 'PayPal'}</p>
                  </div>
                  <div className="review-section">
                    <h3>Order Items</h3>
                    {cart.map(item => (
                      <div key={item.id} className="review-item">
                        <span>{item.title} x {item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="checkout-actions">
                    <Button type="button" variant="outline" size="lg" onClick={() => setStep(2)} disabled={isProcessing}>Back</Button>
                    <Button type="submit" variant="primary" size="lg" disabled={isProcessing}>
                      {isProcessing ? 'Processing...' : 'Place Order'}
                    </Button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-items">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.title} className="summary-item-image" />
                  <div className="summary-item-details">
                    <p className="summary-item-title">{item.title}</p>
                    <p className="summary-item-qty">Qty: {item.quantity}</p>
                  </div>
                  <p className="summary-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="summary-totals">
              <div className="summary-row"><span>Subtotal:</span><span>${(total + savings).toFixed(2)}</span></div>
              {savings > 0 && <div className="summary-row savings"><span>Savings:</span><span>-${savings.toFixed(2)}</span></div>}
              <div className="summary-row"><span>Shipping:</span><span className="free">FREE</span></div>
              
              {/* Gift Points Redemption */}
              {rewardPoints > 0 && (
                <div style={{margin: '0.75rem 0', padding: 0, background: 'transparent', border: 'none'}}>
                  <div className="points-available">
                    <span className="points-icon-small">✨</span>
                    <span>Available Points: {rewardPoints}</span>
                  </div>
                  <div className="points-input-group">
                    <input
                      type="number"
                      min="1"
                      max={rewardPoints}
                      value={pointsToRedeem || ''}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        setPointsToRedeem(val);
                      }}
                      placeholder="Enter points"
                      className="points-input"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPoints}
                      className="apply-points-btn"
                    >
                      Apply
                    </button>
                  </div>
                  {errors.points && <span className="error-text">{errors.points}</span>}
                  <p className="points-info">Each point = $0.10 discount</p>
                </div>
              )}
              
              {pointsDiscount > 0 && (
                <div className="summary-row savings">
                  <span>Points Discount ({pointsToRedeem} pts):</span>
                  <span>-${pointsDiscount.toFixed(2)}</span>
                </div>
              )}
              
              <div className="summary-divider"></div>
              <div className="summary-row total"><span>Total:</span><span>${finalTotal.toFixed(2)}</span></div>
              {pointsToEarn > 0 && (
                <div className="points-earn-badge">
                  <span className="points-icon-small">✨</span>
                  <span>You'll earn {pointsToEarn} reward points with this order!</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

// Made with Bob
