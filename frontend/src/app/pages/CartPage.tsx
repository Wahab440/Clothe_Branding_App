import { Link, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { X } from 'lucide-react';

export function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const navigate = useNavigate();

  const shipping = subtotal > 0 ? 25 : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 px-8 md:px-12 bg-[#FAFAF8] min-h-screen">
        <div className="max-w-[800px] mx-auto text-center space-y-8">
          <h1 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 300, letterSpacing: '0.01em' }}>
            Shopping Cart
          </h1>
          <p className="text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300 }}>
            Your cart is empty
          </p>
          <div className="pt-6">
            <Link 
              to="/shop"
              className="inline-block px-12 py-4 bg-black text-white hover:bg-black/90 transition-colors"
            >
              <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                Continue Shopping
              </span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-8 md:px-12 bg-[#FAFAF8] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-black mb-16" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 300, letterSpacing: '0.01em' }}>
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-7 space-y-8">
            {items.map((item) => (
              <div key={item.id} className="bg-white p-6 flex gap-6">
                {/* Product Image */}
                <Link to={`/product/${item.product.id}`} className="w-32 h-40 flex-shrink-0 bg-[#F5F5F3] overflow-hidden">
                  <ImageWithFallback
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                {/* Product Info */}
                <div className="flex-1 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="text-black hover:opacity-60 transition-opacity" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', fontWeight: 400, letterSpacing: '0.01em' }}>
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-[#888] mt-1 tracking-[0.08em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.08em' }}>
                        {item.product.category}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#888] hover:text-black transition-colors"
                      aria-label="Remove item"
                    >
                      <X className="w-5 h-5" strokeWidth={1.2} />
                    </button>
                  </div>

                  <div className="flex gap-6 text-[#666]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300 }}>
                    <div>
                      <span className="text-[#888]">Color: </span>
                      {item.color}
                    </div>
                    <div>
                      <span className="text-[#888]">Size: </span>
                      {item.size}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    {/* Quantity */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 border border-black/20 hover:border-black transition-colors flex items-center justify-center"
                      >
                        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>−</span>
                      </button>
                      <span className="w-8 text-center" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 border border-black/20 hover:border-black transition-colors flex items-center justify-center"
                      >
                        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>+</span>
                      </button>
                    </div>

                    {/* Price */}
                    <p className="text-black" style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', fontWeight: 400 }}>
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-8 sticky top-32 space-y-6">
              <h2 className="text-black pb-4 border-b border-black/10" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 400, letterSpacing: '0.01em' }}>
                Order Summary
              </h2>

              <div className="space-y-4">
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

              <div className="pt-6 space-y-4">
                <button 
                  onClick={() => navigate('/checkout')}
                  className="w-full px-12 py-5 bg-black text-white hover:bg-black/90 transition-colors"
                >
                  <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                    Proceed to Checkout
                  </span>
                </button>
                <Link 
                  to="/shop"
                  className="block w-full px-12 py-5 border border-black text-black hover:bg-black hover:text-white transition-all text-center"
                >
                  <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                    Continue Shopping
                  </span>
                </Link>
              </div>

              <div className="pt-6 border-t border-black/10">
                <p className="text-[#888] text-center leading-[1.6]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300 }}>
                  Free shipping on orders over $500
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
