import { Product, products } from '../data/products';

// These are placeholder functions that simulate API calls
// Replace these with actual fetch/axios calls to your Express.js backend

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Products
  async getProducts(): Promise<Product[]> {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/products`).then(res => res.json());
    return products;
  },

  async getProductById(id: string): Promise<Product | undefined> {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/products/${id}`).then(res => res.json());
    return products.find(p => p.id === id);
  },

  async getProductsByCategory(category: string): Promise<Product[]> {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/products?category=${category}`).then(res => res.json());
    if (category === 'All') return products;
    return products.filter(p => p.category === category);
  },

  async getFeaturedProducts(): Promise<Product[]> {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/products/featured`).then(res => res.json());
    return products.filter(p => p.featured);
  },

  async getNewArrivals(): Promise<Product[]> {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/products/new-arrivals`).then(res => res.json());
    return products.filter(p => p.newArrival);
  },

  // Cart operations (will be handled by backend)
  async addToCart(productId: string, quantity: number, size: string, color: string) {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/cart`, { method: 'POST', body: JSON.stringify({ productId, quantity, size, color }) });
    return { success: true };
  },

  async updateCartItem(itemId: string, quantity: number) {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/cart/${itemId}`, { method: 'PUT', body: JSON.stringify({ quantity }) });
    return { success: true };
  },

  async removeFromCart(itemId: string) {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/cart/${itemId}`, { method: 'DELETE' });
    return { success: true };
  },

  // Orders
  async createOrder(orderData: any) {
    await delay(500);
    // Replace with: return fetch(`${API_BASE_URL}/orders`, { method: 'POST', body: JSON.stringify(orderData) });
    return { success: true, orderId: 'ORDER-' + Date.now() };
  },

  // Newsletter
  async subscribeNewsletter(email: string) {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/newsletter`, { method: 'POST', body: JSON.stringify({ email }) });
    return { success: true };
  },

  // Contact
  async submitContactForm(formData: any) {
    await delay(300);
    // Replace with: return fetch(`${API_BASE_URL}/contact`, { method: 'POST', body: JSON.stringify(formData) });
    return { success: true };
  },
};
