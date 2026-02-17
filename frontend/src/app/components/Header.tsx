import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export function Header() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-black/5">
      <div className="max-w-[1600px] mx-auto px-8 md:px-12 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-1">
            <Link to="/">
              <h1 className="font-[300] tracking-[0.15em] uppercase cursor-pointer hover:opacity-60 transition-opacity" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', letterSpacing: '0.15em' }}>
                Maison
              </h1>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            <Link to="/shop" className="tracking-[0.08em] uppercase transition-opacity hover:opacity-60" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
              Shop
            </Link>
            <Link to="/shop?filter=new" className="tracking-[0.08em] uppercase transition-opacity hover:opacity-60" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
              New Arrivals
            </Link>
            <Link to="/shop" className="tracking-[0.08em] uppercase transition-opacity hover:opacity-60" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
              Collection
            </Link>
            <a href="#lookbook" className="tracking-[0.08em] uppercase transition-opacity hover:opacity-60" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
              Lookbook
            </a>
          </nav>

          {/* Actions */}
          <div className="flex-1 flex items-center justify-end gap-6">
            <button className="hidden md:block transition-opacity hover:opacity-60" aria-label="Search">
              <Search className="w-[18px] h-[18px]" strokeWidth={1.2} />
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-4">
                <Link to="/orders" className="text-sm font-medium hover:text-gray-600">orders</Link>
                <span className="text-sm font-medium">{user.name.split(' ')[0]}</span>
                <button onClick={logout} className="text-xs uppercase tracking-widest hover:text-gray-600">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="hidden md:block transition-opacity hover:opacity-60" aria-label="Account">
                <User className="w-[18px] h-[18px]" strokeWidth={1.2} />
              </Link>
            )}

            <button
              onClick={() => navigate('/cart')}
              className="relative transition-opacity hover:opacity-60"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.2} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white rounded-full w-5 h-5 flex items-center justify-center" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px' }}>
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden transition-opacity hover:opacity-60"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-[20px] h-[20px]" strokeWidth={1.2} />
              ) : (
                <Menu className="w-[20px] h-[20px]" strokeWidth={1.2} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden pt-6 pb-4 space-y-4 border-t border-black/5 mt-6">
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="block tracking-[0.08em] uppercase transition-opacity hover:opacity-60"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}
            >
              Shop
            </Link>
            <Link
              to="/shop?filter=new"
              onClick={() => setMobileMenuOpen(false)}
              className="block tracking-[0.08em] uppercase transition-opacity hover:opacity-60"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}
            >
              New Arrivals
            </Link>
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="block tracking-[0.08em] uppercase transition-opacity hover:opacity-60"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}
            >
              Collection
            </Link>
            <a
              href="#lookbook"
              onClick={() => setMobileMenuOpen(false)}
              className="block tracking-[0.08em] uppercase transition-opacity hover:opacity-60"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}
            >
              Lookbook
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}