# Shopping App - React

A simple and clean React-based shopping application with user authentication, product listing, and shopping cart functionality.

## Features

✨ **User Authentication**
- Simple signup with name, email, and password
- Login with existing credentials
- Logout functionality
- Password validation

📦 **Product Management**
- Browse available products
- View product details and prices
- Easy add-to-cart functionality

🛒 **Shopping Cart**
- Add products to cart
- Adjust product quantities
- Remove items from cart
- View cart total
- Clear entire cart
- Responsive cart display

## Project Structure

```
src/
├── components/
│   ├── Login.js          # Login component
│   ├── Signup.js         # Signup component
│   ├── Products.js       # Products listing component
│   └── Cart.js           # Shopping cart component
├── context/
│   └── AppContext.js     # Context for auth and cart state management
├── styles/
│   ├── Auth.css          # Auth pages styling
│   ├── Products.css      # Products page styling
│   ├── Cart.css          # Cart page styling
│   └── App.css           # Main app styling
├── App.js                # Main App component
└── index.js              # React entry point
```

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## How to Use

### First Time Users
1. Click "Sign up" on the login page
2. Enter your name, email, and password
3. You'll be logged in automatically

### Returning Users
1. Enter your email and password
2. Click "Login"

### Shopping
1. Browse products on the main page
2. Click "Add to Cart" on any product
3. Click "🛒 Cart" to view your shopping cart
4. Adjust quantities or remove items
5. View your total price

## Available Products

- Laptop - $899.99
- Smartphone - $599.99
- Headphones - $149.99
- Tablet - $399.99
- Smartwatch - $299.99
- Camera - $699.99

## Technologies Used

- **React 18** - UI library
- **React Hooks** - State management
- **Context API** - Global state management
- **CSS3** - Styling with responsive design

## Features Implementation

### Authentication
- User data stored in component state (for demo purposes)
- Email uniqueness validation
- Password confirmation matching
- Login validation

### Cart Management
- Add/remove items
- Quantity adjustment
- Real-time total calculation
- Clear cart functionality

### Responsive Design
- Mobile-friendly layout
- Tablet-optimized views
- Desktop optimized grid layout

## Notes for Development

- This is a demo app with client-side only state management
- User data is not persisted (resets on page refresh)
- All products are hardcoded (can be replaced with API calls)
- No backend authentication (suitable for learning purposes)

## Future Enhancements

- Backend integration for user authentication
- Database for product catalog
- Payment gateway integration
- Order history
- Product filters and search
- User profile management
- Wishlist feature
