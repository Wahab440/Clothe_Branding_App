# Backend Integration Guide

This luxury fashion e-commerce website is fully functional on the frontend and ready to be connected to an Express.js backend.

## Current Architecture

### Frontend (React + TypeScript)
- **Routing**: React Router with multiple pages
- **State Management**: React Context API for shopping cart
- **Mock Data**: Products stored in `/src/app/data/products.ts`
- **API Utilities**: Placeholder functions in `/src/app/utils/api.ts`

### Pages Implemented
1. **Home** (`/`) - Editorial homepage with hero, featured products, lookbook
2. **Shop** (`/shop`) - Product listing with category filters
3. **Product Detail** (`/product/:id`) - Individual product page with add to cart
4. **Cart** (`/cart`) - Shopping cart with quantity management
5. **Checkout** (`/checkout`) - Checkout form with shipping and payment
6. **Order Confirmation** (`/order-confirmation`) - Post-purchase confirmation

## Express.js Backend Integration

### Step 1: Create Express.js API

```javascript
// server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/products', getProducts);
app.get('/api/products/:id', getProductById);
app.get('/api/products/category/:category', getProductsByCategory);

app.post('/api/cart', addToCart);
app.put('/api/cart/:itemId', updateCartItem);
app.delete('/api/cart/:itemId', removeFromCart);

app.post('/api/orders', createOrder);
app.post('/api/newsletter', subscribeNewsletter);
app.post('/api/contact', submitContactForm);

app.listen(3000, () => console.log('Server running on port 3000'));
```

### Step 2: Replace Mock API Functions

Update `/src/app/utils/api.ts`:

```typescript
// Before (Mock)
async getProducts(): Promise<Product[]> {
  await delay(300);
  return products;
}

// After (Real API)
async getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}/products`);
  return response.json();
}
```

### Step 3: Database Schema

**Products Table**
```sql
CREATE TABLE products (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  details JSON,
  sizes JSON,
  colors JSON,
  images JSON,
  in_stock BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  new_arrival BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Orders Table**
```sql
CREATE TABLE orders (
  id VARCHAR(50) PRIMARY KEY,
  user_email VARCHAR(255),
  items JSON,
  shipping_info JSON,
  total DECIMAL(10, 2),
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Newsletter Table**
```sql
CREATE TABLE newsletter_subscribers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Step 4: Environment Variables

Create `.env` file in your React app:

```env
REACT_APP_API_URL=http://localhost:3000/api
```

## Key Files to Modify

1. **`/src/app/utils/api.ts`** - Replace all mock functions with real fetch/axios calls
2. **`/src/app/data/products.ts`** - Remove mock data once database is set up
3. **`/src/app/context/CartContext.tsx`** - Optionally sync cart with backend

## Features Ready for Backend

✅ **Product Management**
- Fetch all products
- Filter by category
- Get product details
- Featured/New arrival flags

✅ **Shopping Cart**
- Add to cart (with size, color, quantity)
- Update quantities
- Remove items
- Persist cart state (currently localStorage, can be moved to backend)

✅ **Checkout Process**
- Collect shipping information
- Payment integration ready (integrate Stripe/PayPal)
- Order creation

✅ **Newsletter**
- Email subscription form

## Recommended Enhancements

1. **Authentication**
   - User registration/login
   - Save addresses
   - Order history

2. **Payment Processing**
   - Integrate Stripe, PayPal, or similar
   - Replace mock payment form in `/src/app/pages/CheckoutPage.tsx`

3. **Admin Panel**
   - Product management
   - Order management
   - Inventory tracking

4. **Search Functionality**
   - Product search
   - Filters (price range, color, size)

5. **Reviews & Ratings**
   - Customer reviews
   - Product ratings

## Testing the Current Build

The app works fully with mock data. To test:

```bash
npm install
npm run dev
```

All features work including:
- Browse products
- Add to cart
- Checkout flow
- Newsletter signup

Cart persists in localStorage between sessions.

## Backend API Endpoints Needed

```
GET    /api/products
GET    /api/products/:id
GET    /api/products/category/:category
GET    /api/products/featured
GET    /api/products/new-arrivals

POST   /api/cart
PUT    /api/cart/:itemId
DELETE /api/cart/:itemId

POST   /api/orders
GET    /api/orders/:id
GET    /api/orders/user/:userId

POST   /api/newsletter
POST   /api/contact

POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/user
```

## File Structure

```
/src
  /app
    /components       # Reusable UI components
    /context          # React Context (Cart state)
    /data             # Mock product data
    /pages            # Page components
    /utils            # API utilities
    routes.ts         # React Router configuration
    App.tsx           # Main app component
```

## Next Steps

1. Set up Express.js server with the required endpoints
2. Create database with the schema above
3. Replace mock API functions with real API calls
4. Integrate payment provider (Stripe recommended)
5. Add user authentication
6. Deploy frontend and backend separately

## Support

For questions about integration, refer to:
- React Router: https://reactrouter.com/
- Express.js: https://expressjs.com/
- Stripe Integration: https://stripe.com/docs
