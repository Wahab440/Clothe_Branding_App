import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { api } from '../utils/api';

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const shipping = 25;
  const total = subtotal + shipping;

  const [formData, setFormData] = useState({
    // Contact
    email: '',
    
    // Shipping
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: '',
    
    // Payment (placeholder - in real app, use Stripe/PayPal)
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // In real implementation, this would send data to Express.js backend
      const orderData = {
        items: items.map(item => ({
          productId: item.product.id,
          quantity: item.quantity,
          size: item.size,
          color: item.color,
          price: item.product.price,
        })),
        shipping: formData,
        total,
        createdAt: new Date().toISOString(),
      };

      const result = await api.createOrder(orderData);
      
      if (result.success) {
        clearCart();
        navigate('/order-confirmation', { state: { orderId: result.orderId } });
      }
    } catch (error) {
      console.error('Order failed:', error);
      alert('There was an error processing your order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="pt-32 pb-20 px-8 md:px-12 bg-[#FAFAF8] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-black mb-16" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 300, letterSpacing: '0.01em' }}>
          Checkout
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Checkout Form */}
          <div className="lg:col-span-7 space-y-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <h2 className="text-black pb-4 border-b border-black/10" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 400, letterSpacing: '0.01em' }}>
                Contact Information
              </h2>
              <div>
                <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                />
              </div>
            </div>

            {/* Shipping Address */}
            <div className="space-y-6">
              <h2 className="text-black pb-4 border-b border-black/10" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 400, letterSpacing: '0.01em' }}>
                Shipping Address
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                  />
                </div>
                <div>
                  <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                  Address
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                  />
                </div>
                <div>
                  <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                    State / Province
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                    ZIP / Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.zipCode}
                    onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                  />
                </div>
                <div>
                  <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                />
              </div>
            </div>

            {/* Payment Information */}
            <div className="space-y-6">
              <h2 className="text-black pb-4 border-b border-black/10" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 400, letterSpacing: '0.01em' }}>
                Payment Information
              </h2>
              
              <div className="bg-[#FFF9F0] p-4 border border-[#E5D5B8]">
                <p className="text-[#8B7355]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300 }}>
                  Note: This is a demo. In production, integrate Stripe, PayPal, or another payment provider.
                </p>
              </div>

              <div>
                <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={formData.cardNumber}
                  onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                />
              </div>

              <div>
                <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                  Name on Card
                </label>
                <input
                  type="text"
                  value={formData.cardName}
                  onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                  />
                </div>
                <div>
                  <label className="block mb-2 tracking-[0.08em] uppercase text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                    CVV
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    value={formData.cvv}
                    onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/10 focus:border-black focus:outline-none transition-colors"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-8 sticky top-32 space-y-6">
              <h2 className="text-black pb-4 border-b border-black/10" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 400, letterSpacing: '0.01em' }}>
                Order Summary
              </h2>

              <div className="space-y-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-4 border-b border-black/5">
                    <div className="w-16 h-20 bg-[#F5F5F3] flex-shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-black" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 400 }}>
                        {item.product.name}
                      </p>
                      <p className="text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 300 }}>
                        {item.size} · {item.color} · Qty {item.quantity}
                      </p>
                      <p className="text-black" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 400 }}>
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex justify-between" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
                  <span className="text-[#666]">Subtotal</span>
                  <span className="text-black">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
                  <span className="text-[#666]">Shipping</span>
                  <span className="text-black">${shipping}</span>
                </div>
                <div className="pt-4 border-t border-black/10 flex justify-between" style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', fontWeight: 400 }}>
                  <span className="text-black">Total</span>
                  <span className="text-black">${total.toLocaleString()}</span>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isProcessing}
                className="w-full px-12 py-5 bg-black text-white hover:bg-black/90 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed mt-6"
              >
                <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                  {isProcessing ? 'Processing...' : 'Complete Order'}
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
