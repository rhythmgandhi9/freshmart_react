import React, { useContext } from 'react';
import { CartContext } from '../context/AppContext';
import '../styles/Products.css';

const SAMPLE_PRODUCTS = [
  { id: 1, name: 'Laptop', price: 899.99, description: 'High-performance laptop' },
  { id: 2, name: 'Smartphone', price: 599.99, description: 'Latest smartphone model' },
  { id: 3, name: 'Headphones', price: 149.99, description: 'Noise-cancelling headphones' },
  { id: 4, name: 'Tablet', price: 399.99, description: 'Portable tablet device' },
  { id: 5, name: 'Smartwatch', price: 299.99, description: 'Smart wearable device' },
  { id: 6, name: 'Camera', price: 699.99, description: 'Digital camera with 4K' },
];

const Products = () => {
  const { addToCart, products } = useContext(CartContext);

  return (
    <div className="products-container">
      <div className="products-header">
        <h2>Fresh Picks</h2>
        <p>Everything you need, all in one place</p>
      </div>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id || product._id} className="product-card">
            <div className="product-image">{product.image || '📦'}</div>
            <h3>{product.name}</h3>
            <p className="description">{product.description}</p>
            <p className="price">${product.price}</p>
            <button
              className="add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              + Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
