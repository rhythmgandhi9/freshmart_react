import React, { useState, createContext, useEffect } from 'react';
import { authAPI, cartAPI, productsAPI } from '../services/api';

export const AuthContext = createContext();
export const CartContext = createContext();

export const AppProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize app state
  useEffect(() => {
    const initializeApp = async () => {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');

      if (token && user) {
        try {
          // Verify token and get fresh user data
          const profileResponse = await authAPI.getProfile();
          setCurrentUser(profileResponse.user);
          setIsLoggedIn(true);

          // Load cart
          await loadCart();
        } catch (error) {
          console.error('Token validation failed:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }

      // Load products
      loadProducts();

      setLoading(false);
    };

    initializeApp();
  }, []);

  const STATIC_PRODUCTS = [
    { id: 1, name: 'Whole Milk', price: 1.99, description: 'Fresh full-fat milk, 1 gallon', image: '🥛' },
    { id: 2, name: 'Eggs', price: 3.49, description: 'Farm fresh eggs, dozen', image: '🥚' },
    { id: 3, name: 'Bread', price: 2.49, description: 'Soft whole wheat bread loaf', image: '🍞' },
    { id: 4, name: 'Bananas', price: 0.99, description: 'Ripe yellow bananas, bunch', image: '🍌' },
    { id: 5, name: 'Chicken Breast', price: 6.99, description: 'Boneless skinless chicken breast, 1 lb', image: '🍗' },
    { id: 6, name: 'Rice', price: 4.99, description: 'Long grain white rice, 5 lb bag', image: '🍚' },
    { id: 7, name: 'Olive Oil', price: 7.49, description: 'Extra virgin olive oil, 16 oz', image: '🫙' },
    { id: 8, name: 'Tomatoes', price: 2.29, description: 'Fresh ripe tomatoes, per lb', image: '🍅' },
    { id: 9, name: 'Shampoo', price: 5.99, description: 'Moisturizing shampoo, 12 oz', image: '🧴' },
    { id: 10, name: 'Dish Soap', price: 3.29, description: 'Grease-cutting dish soap, 20 oz', image: '🧼' },
    { id: 11, name: 'Toothpaste', price: 2.99, description: 'Whitening toothpaste, 6 oz', image: '🪥' },
    { id: 12, name: 'Paper Towels', price: 4.49, description: 'Absorbent paper towels, 6 rolls', image: '🧻' },
  ];

  // Load static products
  const loadProducts = () => {
    setProducts(STATIC_PRODUCTS);
  };

  // Load cart from API
  const loadCart = async () => {
    try {
      const response = await cartAPI.getCart();
      setCart(response.cart?.items || []);
    } catch (error) {
      console.error('Failed to load cart:', error);
      setCart([]);
    }
  };

  // Signup
  const signup = async (email, password, name) => {
    try {
      const response = await authAPI.signup({ email, password, name });
      setCurrentUser(response.user);
      setIsLoggedIn(true);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      return { success: true, message: response.message };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      setCurrentUser(response.user);
      setIsLoggedIn(true);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      await loadCart(); // Load cart after login
      return { success: true, message: response.message };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  // Logout
  const logout = () => {
    authAPI.logout();
    setCurrentUser(null);
    setIsLoggedIn(false);
    setCart([]);
  };

  // Add to Cart
  const addToCart = async (product) => {
    try {
      await cartAPI.addToCart(product.id || product._id);
      await loadCart(); // Refresh cart
    } catch (error) {
      console.error('Failed to add to cart:', error);
      // Fallback to local state update
      const existingItem = cart.find(item => item.product._id === product.id || item.product === product.id);
      if (existingItem) {
        setCart(
          cart.map(item =>
            (item.product._id === product.id || item.product === product.id)
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        );
      } else {
        setCart([...cart, {
          product: product.id || product._id,
          quantity: 1,
          price: product.price,
          _id: Date.now().toString()
        }]);
      }
    }
  };

  // Remove from Cart
  const removeFromCart = async (productId) => {
    try {
      await cartAPI.removeFromCart(productId);
      await loadCart(); // Refresh cart
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      // Fallback to local state update
      setCart(cart.filter(item => item.product._id !== productId && item.product !== productId));
    }
  };

  // Update quantity
  const updateQuantity = async (productId, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(productId);
      return;
    }

    try {
      await cartAPI.updateQuantity(productId, quantity);
      await loadCart(); // Refresh cart
    } catch (error) {
      console.error('Failed to update quantity:', error);
      // Fallback to local state update
      setCart(
        cart.map(item =>
          (item.product._id === productId || item.product === productId)
            ? { ...item, quantity }
            : item
        )
      );
    }
  };

  // Clear Cart
  const clearCart = async () => {
    try {
      await cartAPI.clearCart();
      setCart([]);
    } catch (error) {
      console.error('Failed to clear cart:', error);
      setCart([]);
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, currentUser, signup, login, logout, loading }}>
      <CartContext.Provider
        value={{ cart, products, addToCart, removeFromCart, updateQuantity, clearCart }}
      >
        {children}
      </CartContext.Provider>
    </AuthContext.Provider>
  );
};
