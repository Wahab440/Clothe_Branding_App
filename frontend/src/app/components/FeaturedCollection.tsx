import { ProductCard } from './ProductCard';
import { Link } from 'react-router';

const products = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1762605135012-56a59a059e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb2F0JTIwZmFzaGlvbiUyMG1pbmltYWx8ZW58MXx8fHwxNzcxMTM3MzI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    name: 'Cashmere Overcoat',
    category: 'Outerwear',
    price: '$1,890',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1758186174667-54929c178e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9uJTIwZWRpdG9yaWFsfGVufDF8fHx8MTc3MTEzNzMyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    name: 'Silk Evening Dress',
    category: 'Dresses',
    price: '$2,450',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1536293283170-b4604bbe272f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZmFzaGlvbiUyMG1vZGVsJTIwc3R1ZGlvfGVufDF8fHx8MTc3MTEzNzMyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    name: 'Tailored Blazer',
    category: 'Suiting',
    price: '$1,650',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1682745230951-8a5aa9a474a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYW5kYmFnJTIwbWluaW1hbCUyMHdoaXRlfGVufDF8fHx8MTc3MTEzNzMyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    name: 'Leather Tote',
    category: 'Accessories',
    price: '$890',
  },
];

export function FeaturedCollection() {
  return (
    <section className="py-32 px-8 md:px-12 bg-[#FAFAF8]">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <p className="tracking-[0.12em] uppercase text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.12em' }}>
            Curated Selection
          </p>
          <h2 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 300, letterSpacing: '0.01em' }}>
            Featured Collection
          </h2>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-20">
          <Link to="/shop" className="group inline-flex items-center gap-3 pb-1 border-b border-black transition-opacity hover:opacity-60">
            <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
              View All Products
            </span>
            <span className="text-[18px] transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}