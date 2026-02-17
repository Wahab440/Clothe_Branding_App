import { Link, useLocation } from 'react-router';
import { Check } from 'lucide-react';

export function OrderConfirmationPage() {
  const location = useLocation();
  const orderId = location.state?.orderId || 'N/A';

  return (
    <div className="pt-32 pb-20 px-8 md:px-12 bg-[#FAFAF8] min-h-screen">
      <div className="max-w-[800px] mx-auto text-center space-y-12">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center">
            <Check className="w-10 h-10 text-white" strokeWidth={1.5} />
          </div>
        </div>

        {/* Message */}
        <div className="space-y-6">
          <h1 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 300, letterSpacing: '0.01em' }}>
            Thank You for Your Order
          </h1>
          <p className="text-[#666] max-w-[600px] mx-auto leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300 }}>
            Your order has been successfully placed. We've sent a confirmation email with your order details.
          </p>
        </div>

        {/* Order Number */}
        <div className="bg-white p-8 max-w-[500px] mx-auto space-y-3">
          <p className="tracking-[0.1em] uppercase text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
            Order Number
          </p>
          <p className="text-black" style={{ fontFamily: 'Inter, sans-serif', fontSize: '20px', fontWeight: 400 }}>
            {orderId}
          </p>
        </div>

        {/* Info Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[600px] mx-auto pt-8">
          <div className="space-y-2">
            <h3 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', fontWeight: 400 }}>
              What's Next?
            </h3>
            <p className="text-[#666] leading-[1.6]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
              We're preparing your order for shipment. You'll receive a tracking number via email once your items ship.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', fontWeight: 400 }}>
              Delivery Time
            </h3>
            <p className="text-[#666] leading-[1.6]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
              Standard delivery takes 5-7 business days. Express shipping options are available.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-12">
          <Link 
            to="/shop"
            className="inline-block px-12 py-4 bg-black text-white hover:bg-black/90 transition-colors"
          >
            <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
              Continue Shopping
            </span>
          </Link>
          <Link 
            to="/"
            className="inline-block px-12 py-4 border border-black text-black hover:bg-black hover:text-white transition-all"
          >
            <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
              Return Home
            </span>
          </Link>
        </div>

        {/* Support */}
        <div className="pt-12 border-t border-black/10">
          <p className="text-[#888] leading-[1.6]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300 }}>
            Need help? Contact our customer service team at <a href="mailto:support@maison.com" className="text-black hover:opacity-60 transition-opacity">support@maison.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
