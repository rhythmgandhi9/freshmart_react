import React, { useContext } from 'react';
import { CartContext } from '../context/AppContext';
import '../styles/Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Cart</h2>
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <p>Your cart is empty</p>
          <span>Add some items to get started</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Cart <span className="cart-count">{itemCount} items</span></h2>
      <div className="cart-items">
        {cart.map(item => (
          <div key={item._id || item.product} className="cart-item">
            <div className="item-info">
              <h4>{item.product?.name || 'Product'}</h4>
              <p>${item.price}</p>
            </div>
            <div className="item-quantity">
              <button onClick={() => updateQuantity(item.product._id || item.product, item.quantity - 1)}>-</button>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.product._id || item.product, parseInt(e.target.value))}
              />
              <button onClick={() => updateQuantity(item.product._id || item.product, item.quantity + 1)}>+</button>
            </div>
            <div className="item-total">
              <p>${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.product._id || item.product)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div className="cart-summary-row">
          <h3>Order Total</h3>
          <span className="cart-total-amount">${total.toFixed(2)}</span>
        </div>
        <div className="cart-actions">
          <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
          <button className="checkout-btn">Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
