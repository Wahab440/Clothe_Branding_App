import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { Product } from '../data/products';
import { Check } from 'lucide-react';

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [currentImage, setCurrentImage] = useState(0);
  const [showAddedConfirmation, setShowAddedConfirmation] = useState(false);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      setSelectedSize(foundProduct.sizes[0]);
      setSelectedColor(foundProduct.colors[0]);
    } else {
      navigate('/shop');
    }
  }, [id, navigate]);

  if (!product) {
    return null;
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    
    addItem(product, quantity, selectedSize, selectedColor);
    setShowAddedConfirmation(true);
    setTimeout(() => setShowAddedConfirmation(false), 3000);
  };

  return (
    <div className="pt-32 pb-20 px-8 md:px-12 bg-[#FAFAF8] min-h-screen">
      <div className="max-w-[1600px] mx-auto">
        {/* Breadcrumb */}
        <div className="mb-12">
          <div className="flex items-center gap-3 text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 300 }}>
            <Link to="/" className="hover:text-black transition-colors">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-black transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-black">{product.name}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          {/* Images */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="aspect-[3/4] bg-white overflow-hidden">
              <ImageWithFallback
                src={product.images[currentImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`aspect-square bg-white overflow-hidden border-2 transition-colors ${
                      currentImage === index ? 'border-black' : 'border-transparent'
                    }`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-4">
              <p className="tracking-[0.1em] uppercase text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                {product.category}
              </p>
              <h1 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 300, letterSpacing: '0.01em' }}>
                {product.name}
              </h1>
              <p className="text-black" style={{ fontFamily: 'Inter, sans-serif', fontSize: '24px', fontWeight: 300 }}>
                ${product.price.toLocaleString()}
              </p>
            </div>

            {/* Description */}
            <div className="space-y-4 py-6 border-y border-black/10">
              <p className="text-[#666] leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300 }}>
                {product.description}
              </p>
            </div>

            {/* Color Selection */}
            <div className="space-y-4">
              <p className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                Color: {selectedColor}
              </p>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-6 py-3 border transition-all ${
                      selectedColor === color
                        ? 'border-black bg-black text-white'
                        : 'border-black/20 bg-white text-black hover:border-black'
                    }`}
                  >
                    <span className="tracking-[0.08em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                      {color}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-4">
              <p className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                Size: {selectedSize}
              </p>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 border transition-all ${
                      selectedSize === size
                        ? 'border-black bg-black text-white'
                        : 'border-black/20 bg-white text-black hover:border-black'
                    }`}
                  >
                    <span className="tracking-[0.08em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.08em' }}>
                      {size}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-4">
              <p className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                Quantity
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 border border-black/20 hover:border-black transition-colors flex items-center justify-center"
                >
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '18px' }}>−</span>
                </button>
                <span className="w-12 text-center" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 border border-black/20 hover:border-black transition-colors flex items-center justify-center"
                >
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '18px' }}>+</span>
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="pt-6">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full px-12 py-5 bg-black text-white hover:bg-black/90 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed relative"
              >
                {showAddedConfirmation ? (
                  <span className="flex items-center justify-center gap-2">
                    <Check className="w-4 h-4" />
                    <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                      Added to Cart
                    </span>
                  </span>
                ) : (
                  <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </span>
                )}
              </button>
            </div>

            {/* Product Details */}
            <div className="space-y-4 pt-8 border-t border-black/10">
              <p className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                Details
              </p>
              <ul className="space-y-2">
                {product.details.map((detail, index) => (
                  <li key={index} className="text-[#666] leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
                    • {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
