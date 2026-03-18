import React, { useState, useContext } from 'react';
import { AuthContext, AppProvider, CartContext } from './context/AppContext';
import Login from './components/Login';
import Signup from './components/Signup';
import Products from './components/Products';
import Cart from './components/Cart';
import './styles/App.css';

const AppContent = () => {
  const { isLoggedIn, currentUser, logout, loading } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const [showLogin, setShowLogin] = useState(true);
  const [showCart, setShowCart] = useState(false);

  if (loading) {
    return (
      <div className="app loading">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="app">
        {showLogin ? (
          <Login onSwitchToSignup={() => setShowLogin(false)} />
        ) : (
          <Signup onSwitchToLogin={() => setShowLogin(true)} />
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <h1>FreshMart</h1>
        </div>
        <div className="header-middle">
          <button
            className={`nav-btn ${!showCart ? 'active' : ''}`}
            onClick={() => setShowCart(false)}
          >
            Products
          </button>
          <button
            className={`nav-btn cart-nav ${showCart ? 'active' : ''}`}
            onClick={() => setShowCart(true)}
          >
            Cart {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
          </button>
        </div>
        <div className="header-right">
          <span className="user-name">Welcome, {currentUser.name}</span>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="main-content">
        {showCart ? <Cart /> : <Products />}
      </main>

      <footer className="footer">
        <p>&copy; 2024 FreshMart. All rights reserved.</p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
