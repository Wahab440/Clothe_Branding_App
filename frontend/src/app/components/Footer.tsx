import { Instagram, Facebook, Twitter } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { api } from '../utils/api';

export function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      await api.subscribeNewsletter(email);
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    } catch (error) {
      console.error('Newsletter subscription failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#FAFAF8] border-t border-black/5">
      {/* Newsletter */}
      <div className="border-b border-black/5 py-20 px-8 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="max-w-[700px] mx-auto text-center space-y-8">
            <h3 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', fontWeight: 300, letterSpacing: '0.01em' }}>
              Join Our Newsletter
            </h3>
            <p className="text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
              Be the first to know about new collections, exclusive offers, and editorial content
            </p>
            
            {isSubscribed ? (
              <p className="text-black" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 400 }}>
                Thank you for subscribing!
              </p>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-0 max-w-[500px] mx-auto">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-6 py-4 bg-white border border-r-0 border-black/10 focus:outline-none focus:border-black/30 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 300 }}
                />
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-4 bg-black text-white border border-black hover:bg-white hover:text-black transition-all duration-300 disabled:bg-gray-400"
                >
                  <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16 px-8 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
            {/* Brand */}
            <div className="md:col-span-4 space-y-6">
              <h4 className="font-[300] tracking-[0.15em] uppercase" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', letterSpacing: '0.15em' }}>
                Maison
              </h4>
              <p className="text-[#888] max-w-[350px] leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
                A luxury fashion house dedicated to timeless elegance and exceptional craftsmanship
              </p>
              <div className="flex gap-5 pt-2">
                <a href="#" className="transition-opacity hover:opacity-60" aria-label="Instagram">
                  <Instagram className="w-[18px] h-[18px]" strokeWidth={1.2} />
                </a>
                <a href="#" className="transition-opacity hover:opacity-60" aria-label="Facebook">
                  <Facebook className="w-[18px] h-[18px]" strokeWidth={1.2} />
                </a>
                <a href="#" className="transition-opacity hover:opacity-60" aria-label="Twitter">
                  <Twitter className="w-[18px] h-[18px]" strokeWidth={1.2} />
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="md:col-span-2">
              <h5 className="tracking-[0.1em] uppercase mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                Shop
              </h5>
              <ul className="space-y-3">
                {['New Arrivals', 'Collection', 'Accessories', 'Gift Cards'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[#888] transition-opacity hover:opacity-60" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h5 className="tracking-[0.1em] uppercase mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                About
              </h5>
              <ul className="space-y-3">
                {['Our Story', 'Craftsmanship', 'Sustainability', 'Careers'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[#888] transition-opacity hover:opacity-60" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h5 className="tracking-[0.1em] uppercase mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                Support
              </h5>
              <ul className="space-y-3">
                {['Contact Us', 'Shipping', 'Returns', 'Size Guide'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[#888] transition-opacity hover:opacity-60" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h5 className="tracking-[0.1em] uppercase mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                Legal
              </h5>
              <ul className="space-y-3">
                {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[#888] transition-opacity hover:opacity-60" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/5 py-8 px-8 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <p className="text-center text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300 }}>
            © 2026 Maison. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}