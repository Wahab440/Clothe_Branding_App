import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router';

export function Hero() {
  return (
    <section className="relative h-screen w-full">
      {/* Hero Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1759090889296-1b82083f981d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwZWRpdG9yaWFsJTIwd29tYW4lMjBlbGVnYW50fGVufDF8fHx8MTc3MTEzNzMyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Editorial campaign"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-8">
        <div className="max-w-[700px] space-y-8">
          <p className="tracking-[0.12em] uppercase text-white/90" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.12em' }}>
            Spring / Summer 2026
          </p>
          <h2 className="text-white leading-[1.1]" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(48px, 8vw, 88px)', fontWeight: 300, letterSpacing: '0.02em' }}>
            The Art of Timeless Elegance
          </h2>
          <p className="text-white/80 max-w-[480px] mx-auto leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300 }}>
            Discover our new collection where heritage craftsmanship meets contemporary design
          </p>
          <div className="pt-6">
            <Link to="/shop" className="group relative inline-block px-12 py-4 bg-white text-black overflow-hidden transition-all duration-500 hover:bg-black hover:text-white">
              <span className="relative z-10 tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                Explore Collection
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <p className="text-white/70 tracking-[0.12em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.12em' }}>
          Scroll
        </p>
        <div className="w-px h-12 bg-white/30" />
      </div>
    </section>
  );
}