import React, { createContext, useContext, useState, useEffect } from 'react';
import { books } from '../data/booksData';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // User Authentication State
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Cart State
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  // Order History State
  const [orders, setOrders] = useState([]);

  // Reward Points State
  const [rewardPoints, setRewardPoints] = useState(0);

  // UI State
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('bookmind_user');
    const savedCart = localStorage.getItem('bookmind_cart');
    const savedOrders = localStorage.getItem('bookmind_orders');
    const savedPoints = localStorage.getItem('bookmind_points');

    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }

    if (savedCart) {
      const cartData = JSON.parse(savedCart);
      setCart(cartData);
      setCartCount(cartData.reduce((sum, item) => sum + item.quantity, 0));
    }

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }

    if (savedPoints) {
      setRewardPoints(parseInt(savedPoints, 10));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem('bookmind_cart', JSON.stringify(cart));
    } else {
      localStorage.removeItem('bookmind_cart');
    }
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  }, [cart]);

  // Authentication Functions
  const login = (email, password) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const userData = {
        id: Date.now(),
        email,
        name: email.split('@')[0],
        joinedDate: new Date().toISOString()
      };
      
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('bookmind_user', JSON.stringify(userData));
      setLoading(false);
      showNotification('Login successful!', 'success');
    }, 1000);
  };

  const signup = (name, email, password) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const userData = {
        id: Date.now(),
        email,
        name,
        joinedDate: new Date().toISOString()
      };
      
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('bookmind_user', JSON.stringify(userData));
      setLoading(false);
      showNotification('Account created successfully!', 'success');
    }, 1000);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('bookmind_user');
    showNotification('Logged out successfully', 'info');
  };

  // Cart Functions
  const addToCart = (book, quantity = 1) => {
    const existingItem = cart.find(item => item.id === book.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === book.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
      showNotification(`Updated quantity for "${book.title}"`, 'success');
    } else {
      setCart([...cart, { ...book, quantity }]);
      showNotification(`"${book.title}" added to cart`, 'success');
    }
  };

  const removeFromCart = (bookId) => {
    const item = cart.find(item => item.id === bookId);
    setCart(cart.filter(item => item.id !== bookId));
    if (item) {
      showNotification(`"${item.title}" removed from cart`, 'info');
    }
  };

  const updateCartQuantity = (bookId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    
    setCart(cart.map(item =>
      item.id === bookId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('bookmind_cart');
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartSavings = () => {
    return cart.reduce((total, item) => {
      const savings = (item.originalPrice - item.price) * item.quantity;
      return total + savings;
    }, 0);
  };

  // Reward Points Functions
  const redeemPoints = (pointsToRedeem) => {
    if (pointsToRedeem > rewardPoints) {
      showNotification('Insufficient reward points', 'error');
      return 0;
    }
    
    // Each point = $0.10 discount
    const discount = pointsToRedeem * 0.10;
    return discount;
  };

  // Order Functions
  const placeOrder = (orderDetails) => {
    setLoading(true);
    
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const orderTotal = getCartTotal();
        const pointsRedeemed = orderDetails.pointsRedeemed || 0;
        const pointsDiscount = orderDetails.pointsDiscount || 0;
        
        // Calculate final total after points redemption
        const finalTotal = Math.max(0, orderTotal - pointsDiscount);
        
        // Calculate reward points: 1 point per $10 spent (on final total)
        const pointsEarned = Math.floor(finalTotal / 10);
        
        const newOrder = {
          id: `ORD-${Date.now()}`,
          userId: user?.id,
          items: [...cart],
          subtotal: orderTotal,
          pointsRedeemed,
          pointsDiscount,
          total: finalTotal,
          savings: getCartSavings(),
          pointsEarned,
          ...orderDetails,
          status: 'Processing',
          orderDate: new Date().toISOString(),
          estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
          canCancel: true
        };
        
        const updatedOrders = [newOrder, ...orders];
        setOrders(updatedOrders);
        localStorage.setItem('bookmind_orders', JSON.stringify(updatedOrders));
        
        // Update reward points: deduct redeemed, add earned
        const newPoints = rewardPoints - pointsRedeemed + pointsEarned;
        setRewardPoints(newPoints);
        localStorage.setItem('bookmind_points', newPoints.toString());
        
        clearCart();
        setLoading(false);
        showNotification(`Order placed! You earned ${pointsEarned} reward points!`, 'success');
        
        resolve(newOrder);
      }, 1500);
    });
  };

  const cancelOrder = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
      showNotification('Order not found', 'error');
      return;
    }

    // Check if order can be cancelled (within 48 hours)
    const orderDate = new Date(order.orderDate);
    const now = new Date();
    const hoursDiff = (now - orderDate) / (1000 * 60 * 60);
    
    if (hoursDiff > 48) {
      showNotification('Cannot cancel order after 48 hours', 'error');
      return;
    }

    if (order.status === 'Cancelled') {
      showNotification('Order is already cancelled', 'info');
      return;
    }

    if (order.status === 'Delivered') {
      showNotification('Cannot cancel delivered orders', 'error');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const updatedOrders = orders.map(o =>
        o.id === orderId
          ? { ...o, status: 'Cancelled', canCancel: false, cancelledDate: new Date().toISOString() }
          : o
      );
      
      setOrders(updatedOrders);
      localStorage.setItem('bookmind_orders', JSON.stringify(updatedOrders));
      
      // Refund reward points if any were earned
      if (order.pointsEarned) {
        const newPoints = Math.max(0, rewardPoints - order.pointsEarned);
        setRewardPoints(newPoints);
        localStorage.setItem('bookmind_points', newPoints.toString());
      }
      
      setLoading(false);
      showNotification('Order cancelled successfully', 'success');
    }, 1000);
  };

  const buyAgain = (orderItems) => {
    orderItems.forEach(item => {
      const book = books.find(b => b.id === item.id);
      if (book) {
        addToCart(book, item.quantity);
      }
    });
    showNotification('Items added to cart', 'success');
  };

  // Notification Functions
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // AI Recommendation Functions
  const getPersonalizedRecommendations = () => {
    // Simulate AI-based recommendations
    if (orders.length > 0) {
      // Get categories from previous orders
      const purchasedCategories = orders
        .flatMap(order => order.items)
        .map(item => item.category);
      
      // Recommend books from similar categories
      return books
        .filter(book => purchasedCategories.includes(book.category))
        .filter(book => !orders.some(order => 
          order.items.some(item => item.id === book.id)
        ))
        .slice(0, 4);
    }
    
    // Default to AI recommended books
    return books.filter(book => book.aiRecommended).slice(0, 4);
  };

  const value = {
    // User State
    user,
    isAuthenticated,
    login,
    signup,
    logout,
    
    // Cart State
    cart,
    cartCount,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartSavings,
    
    // Order State
    orders,
    placeOrder,
    cancelOrder,
    buyAgain,
    
    // Reward Points
    rewardPoints,
    redeemPoints,
    
    // UI State
    loading,
    setLoading,
    notification,
    showNotification,
    
    // AI Features
    getPersonalizedRecommendations
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Made with Bob
