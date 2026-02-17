/**
 * Utility functions for formatting data
 */

export const formatPrice = (price: number): string => {
  return `$${price.toLocaleString()}`;
};

export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatOrderId = (id: string): string => {
  return id.toUpperCase();
};

export const calculateSubtotal = (items: any[]): number => {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
};

export const calculateShipping = (subtotal: number): number => {
  return subtotal > 500 ? 0 : 25;
};

export const calculateTotal = (subtotal: number, shipping: number): number => {
  return subtotal + shipping;
};
