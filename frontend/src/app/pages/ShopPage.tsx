import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { ProductCard } from '../components/ProductCard';
import { products as allProducts, categories } from '../data/products';
import { Filter } from 'lucide-react';

export function ShopPage() {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Check for filter parameter in URL
    const filterParam = searchParams.get('filter');
    if (filterParam === 'new') {
      setFilteredProducts(allProducts.filter(p => p.newArrival));
    } else if (selectedCategory === 'All') {
      setFilteredProducts(allProducts);
    } else {
      setFilteredProducts(allProducts.filter(p => p.category === selectedCategory));
    }
  }, [selectedCategory, searchParams]);

  return (
    <div className="pt-32 pb-20 px-8 md:px-12 bg-[#FAFAF8] min-h-screen">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 300, letterSpacing: '0.01em' }}>
            {searchParams.get('filter') === 'new' ? 'New Arrivals' : 'All Products'}
          </h1>
          <p className="text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Filters Sidebar */}
          <aside className="md:w-64 flex-shrink-0">
            <div className="sticky top-32">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden w-full flex items-center justify-between px-6 py-4 bg-white border border-black/10 mb-6"
              >
                <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                  Filters
                </span>
                <Filter className="w-4 h-4" strokeWidth={1.2} />
              </button>

              {/* Filter Content */}
              <div className={`${showFilters ? 'block' : 'hidden'} md:block space-y-8`}>
                <div>
                  <h3 className="tracking-[0.1em] uppercase mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                    Category
                  </h3>
                  <ul className="space-y-3">
                    {categories.map((category) => (
                      <li key={category}>
                        <button
                          onClick={() => {
                            setSelectedCategory(category);
                            setShowFilters(false);
                          }}
                          className={`text-left transition-opacity hover:opacity-60 ${
                            selectedCategory === category ? 'text-black' : 'text-[#888]'
                          }`}
                          style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: selectedCategory === category ? 400 : 300 }}
                        >
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    image={product.images[0]}
                    name={product.name}
                    category={product.category}
                    price={`$${product.price.toLocaleString()}`}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300 }}>
                  No products found in this category
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
