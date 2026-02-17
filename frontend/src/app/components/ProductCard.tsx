import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router';

interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  category: string;
  price: string;
}

export function ProductCard({ id, image, name, category, price }: ProductCardProps) {
  return (
    <Link to={`/product/${id}`} className="group cursor-pointer block">
      {/* Image Container */}
      <div className="relative aspect-[3/4] bg-[#F5F5F3] mb-6 overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
        />
        
        {/* Hover overlay with subtle CTA */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500 flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100">
          <div className="px-8 py-3 border border-white/90 backdrop-blur-sm">
            <span className="text-white tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.1em' }}>
              Quick View
            </span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2 px-2">
        <p className="text-[#888] tracking-[0.08em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.08em' }}>
          {category}
        </p>
        <h3 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 400, letterSpacing: '0.01em' }}>
          {name}
        </h3>
        <p className="text-black" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
          {price}
        </p>
      </div>
    </Link>
  );
}