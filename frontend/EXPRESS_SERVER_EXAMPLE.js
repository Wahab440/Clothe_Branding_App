/**
 * Example Express.js Server for Maison E-commerce
 * 
 * This is a basic example to get you started.
 * In production, you should:
 * - Use a proper database (PostgreSQL, MongoDB, etc.)
 * - Add authentication and authorization
 * - Implement proper error handling
 * - Add input validation
 * - Use environment variables
 * - Implement payment processing (Stripe, PayPal)
 */

const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (replace with actual database)
let products = []; // Import from your database
let orders = [];
let newsletterSubscribers = [];

// ==================== PRODUCTS ====================

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// Get products by category
app.get('/api/products/category/:category', (req, res) => {
  const categoryProducts = products.filter(p => p.category === req.params.category);
  res.json(categoryProducts);
});

// Get featured products
app.get('/api/products/featured', (req, res) => {
  const featured = products.filter(p => p.featured);
  res.json(featured);
});

// Get new arrivals
app.get('/api/products/new-arrivals', (req, res) => {
  const newArrivals = products.filter(p => p.newArrival);
  res.json(newArrivals);
});

// ==================== CART ====================

// Add to cart (if using server-side cart)
app.post('/api/cart', (req, res) => {
  const { productId, quantity, size, color } = req.body;
  
  // Validate input
  if (!productId || !quantity || !size || !color) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  // In production, associate cart with user session/account
  res.json({ success: true, message: 'Item added to cart' });
});

// Update cart item
app.put('/api/cart/:itemId', (req, res) => {
  const { quantity } = req.body;
  
  if (!quantity || quantity < 0) {
    return res.status(400).json({ error: 'Invalid quantity' });
  }
  
  res.json({ success: true, message: 'Cart updated' });
});

// Remove from cart
app.delete('/api/cart/:itemId', (req, res) => {
  res.json({ success: true, message: 'Item removed from cart' });
});

// ==================== ORDERS ====================

// Create order
app.post('/api/orders', async (req, res) => {
  const { items, shipping, total } = req.body;
  
  // Validate input
  if (!items || !shipping || !total) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  // Generate order ID
  const orderId = 'ORDER-' + Date.now();
  
  // Create order object
  const order = {
    id: orderId,
    items,
    shipping,
    total,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  
  // Save to database (in this example, just in-memory)
  orders.push(order);
  
  // In production:
  // 1. Validate product availability and prices
  // 2. Process payment with payment provider
  // 3. Save to database
  // 4. Send confirmation email
  // 5. Update inventory
  
  res.json({ success: true, orderId });
});

// Get order by ID
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

// Get orders by user (requires authentication)
app.get('/api/orders/user/:userId', (req, res) => {
  // In production, verify user authentication
  const userOrders = orders.filter(o => o.userId === req.params.userId);
  res.json(userOrders);
});

// ==================== NEWSLETTER ====================

// Subscribe to newsletter
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  
  // Check if already subscribed
  if (newsletterSubscribers.includes(email)) {
    return res.json({ success: true, message: 'Already subscribed' });
  }
  
  // Add to subscribers
  newsletterSubscribers.push(email);
  
  // In production:
  // 1. Save to database
  // 2. Send welcome email
  // 3. Add to email marketing platform
  
  res.json({ success: true, message: 'Successfully subscribed' });
});

// ==================== CONTACT ====================

// Submit contact form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  // In production:
  // 1. Save to database
  // 2. Send email notification to support team
  // 3. Send confirmation email to user
  
  res.json({ success: true, message: 'Message sent successfully' });
});

// ==================== AUTHENTICATION (Optional) ====================

// Register user
app.post('/api/auth/register', async (req, res) => {
  const { email, password, firstName, lastName } = req.body;
  
  // In production:
  // 1. Validate input
  // 2. Hash password with bcrypt
  // 3. Check if user exists
  // 4. Save to database
  // 5. Generate JWT token
  // 6. Send verification email
  
  res.json({ success: true, message: 'User registered successfully' });
});

// Login user
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  // In production:
  // 1. Validate input
  // 2. Find user in database
  // 3. Compare password with bcrypt
  // 4. Generate JWT token
  // 5. Return user data and token
  
  res.json({ success: true, token: 'jwt-token-here', user: {} });
});

// Get current user
app.get('/api/auth/user', (req, res) => {
  // In production:
  // 1. Verify JWT token from Authorization header
  // 2. Get user from database
  // 3. Return user data
  
  res.json({ user: {} });
});

// ==================== PAYMENT (Stripe Example) ====================

// Create payment intent (Stripe)
app.post('/api/payment/create-intent', async (req, res) => {
  const { amount } = req.body;
  
  // In production with Stripe:
  /*
  const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
  
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount * 100, // Convert to cents
    currency: 'usd',
    automatic_payment_methods: {
      enabled: true,
    },
  });
  
  res.json({ clientSecret: paymentIntent.client_secret });
  */
  
  res.json({ clientSecret: 'mock-client-secret' });
});

// ==================== ERROR HANDLING ====================

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// ==================== START SERVER ====================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Maison API Server running on http://localhost:${PORT}`);
  console.log(`📦 Products endpoint: http://localhost:${PORT}/api/products`);
  console.log(`🛒 Cart endpoint: http://localhost:${PORT}/api/cart`);
  console.log(`📋 Orders endpoint: http://localhost:${PORT}/api/orders`);
});

// ==================== DATABASE CONNECTION EXAMPLE ====================

/**
 * Example PostgreSQL connection with pg library:
 * 
 * const { Pool } = require('pg');
 * 
 * const pool = new Pool({
 *   user: process.env.DB_USER,
 *   host: process.env.DB_HOST,
 *   database: process.env.DB_NAME,
 *   password: process.env.DB_PASSWORD,
 *   port: 5432,
 * });
 * 
 * // Example query
 * app.get('/api/products', async (req, res) => {
 *   const result = await pool.query('SELECT * FROM products WHERE in_stock = true');
 *   res.json(result.rows);
 * });
 */

/**
 * Example MongoDB connection with mongoose:
 * 
 * const mongoose = require('mongoose');
 * 
 * mongoose.connect(process.env.MONGODB_URI)
 *   .then(() => console.log('Connected to MongoDB'))
 *   .catch(err => console.error('MongoDB connection error:', err));
 * 
 * // Define schema
 * const ProductSchema = new mongoose.Schema({
 *   name: String,
 *   price: Number,
 *   category: String,
 *   // ... other fields
 * });
 * 
 * const Product = mongoose.model('Product', ProductSchema);
 * 
 * // Example query
 * app.get('/api/products', async (req, res) => {
 *   const products = await Product.find({ inStock: true });
 *   res.json(products);
 * });
 */
