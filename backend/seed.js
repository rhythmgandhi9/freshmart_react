const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

// Load environment variables
dotenv.config();

// Sample products data
const sampleProducts = [
  {
    name: 'Laptop',
    description: 'High-performance laptop with latest processor and ample storage',
    price: 899.99,
    category: 'electronics',
    image: '💻',
    stockQuantity: 50
  },
  {
    name: 'Smartphone',
    description: 'Latest smartphone model with advanced camera and features',
    price: 599.99,
    category: 'electronics',
    image: '📱',
    stockQuantity: 100
  },
  {
    name: 'Headphones',
    description: 'Noise-cancelling wireless headphones for immersive audio experience',
    price: 149.99,
    category: 'accessories',
    image: '🎧',
    stockQuantity: 75
  },
  {
    name: 'Tablet',
    description: 'Portable tablet device perfect for work and entertainment',
    price: 399.99,
    category: 'electronics',
    image: '📱',
    stockQuantity: 30
  },
  {
    name: 'Smartwatch',
    description: 'Smart wearable device with health monitoring and notifications',
    price: 299.99,
    category: 'wearables',
    image: '⌚',
    stockQuantity: 60
  },
  {
    name: 'Camera',
    description: 'Digital camera with 4K video recording and advanced photography features',
    price: 699.99,
    category: 'electronics',
    image: '📷',
    stockQuantity: 25
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking',
    price: 29.99,
    category: 'accessories',
    image: '🖱️',
    stockQuantity: 150
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with excellent sound quality',
    price: 79.99,
    category: 'accessories',
    image: '🔊',
    stockQuantity: 80
  }
];

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shopping-app', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${products.length} products successfully`);

    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');

  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

// Run the seed function
seedProducts();
