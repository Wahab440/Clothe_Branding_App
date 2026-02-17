export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  images: string[];
  description: string;
  details: string[];
  sizes: string[];
  colors: string[];
  inStock: boolean;
  featured: boolean;
  newArrival: boolean;
}

// Mock product data - This will be replaced with API calls to Express.js backend
export const products: Product[] = [
  {
    id: '1',
    name: 'Cashmere Overcoat',
    category: 'Outerwear',
    price: 1890,
    images: [
      'https://images.unsplash.com/photo-1762605135012-56a59a059e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb2F0JTIwZmFzaGlvbiUyMG1pbmltYWx8ZW58MXx8fHwxNzcxMTM3MzI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description: 'A timeless cashmere overcoat crafted from the finest Italian wool. Features a classic silhouette with modern tailoring details.',
    details: [
      '100% Premium Cashmere',
      'Italian craftsmanship',
      'Dry clean only',
      'Made in Italy',
      'Classic fit with notch lapels'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Camel', 'Navy', 'Charcoal'],
    inStock: true,
    featured: true,
    newArrival: false,
  },
  {
    id: '2',
    name: 'Silk Evening Dress',
    category: 'Dresses',
    price: 2450,
    images: [
      'https://images.unsplash.com/photo-1758186174667-54929c178e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9uJTIwZWRpdG9yaWFsfGVufDF8fHx8MTc3MTEzNzMyNnww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'An elegant silk evening dress with a fluid silhouette. Perfect for special occasions and formal events.',
    details: [
      '100% Silk Charmeuse',
      'Lined with silk crepe',
      'Hidden back zipper',
      'Made in France',
      'Slim fit'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black', 'Ivory', 'Emerald'],
    inStock: true,
    featured: true,
    newArrival: true,
  },
  {
    id: '3',
    name: 'Tailored Blazer',
    category: 'Suiting',
    price: 1650,
    images: [
      'https://images.unsplash.com/photo-1536293283170-b4604bbe272f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZmFzaGlvbiUyMG1vZGVsJTIwc3R1ZGlvfGVufDF8fHx8MTc3MTEzNzMyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'A perfectly tailored blazer in premium wool. Versatile enough for both professional and casual settings.',
    details: [
      'Virgin wool blend',
      'Fully lined',
      'Peaked lapels',
      'Made in Italy',
      'Regular fit'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Cream'],
    inStock: true,
    featured: true,
    newArrival: false,
  },
  {
    id: '4',
    name: 'Leather Tote',
    category: 'Accessories',
    price: 890,
    images: [
      'https://images.unsplash.com/photo-1682745230951-8a5aa9a474a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYW5kYmFnJTIwbWluaW1hbCUyMHdoaXRlfGVufDF8fHx8MTc3MTEzNzMyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'A minimalist leather tote crafted from full-grain Italian leather. Features a spacious interior and refined details.',
    details: [
      'Full-grain Italian leather',
      'Cotton canvas lining',
      'Interior zip pocket',
      'Made in Italy',
      'One size'
    ],
    sizes: ['One Size'],
    colors: ['Black', 'Tan', 'Cognac'],
    inStock: true,
    featured: true,
    newArrival: false,
  },
  {
    id: '5',
    name: 'Merino Wool Sweater',
    category: 'Knitwear',
    price: 580,
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description: 'A luxurious merino wool crewneck sweater. Lightweight yet warm, perfect for layering or wearing alone.',
    details: [
      '100% Merino Wool',
      'Ribbed collar and cuffs',
      'Hand wash recommended',
      'Made in Scotland',
      'Regular fit'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Oatmeal', 'Navy', 'Forest Green'],
    inStock: true,
    featured: false,
    newArrival: true,
  },
  {
    id: '6',
    name: 'Wide-Leg Trousers',
    category: 'Bottoms',
    price: 720,
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description: 'Elegant wide-leg trousers in premium Italian wool. A modern silhouette with timeless appeal.',
    details: [
      'Italian virgin wool',
      'High-waisted',
      'Side zip closure',
      'Made in Portugal',
      'Relaxed fit'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Cream', 'Camel'],
    inStock: true,
    featured: false,
    newArrival: true,
  },
  {
    id: '7',
    name: 'Silk Blouse',
    category: 'Tops',
    price: 650,
    images: [
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description: 'A refined silk blouse with delicate details. Effortlessly elegant for any occasion.',
    details: [
      '100% Silk',
      'Mother-of-pearl buttons',
      'Dry clean only',
      'Made in France',
      'Relaxed fit'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivory', 'Black', 'Blush'],
    inStock: true,
    featured: false,
    newArrival: false,
  },
  {
    id: '8',
    name: 'Leather Ankle Boots',
    category: 'Footwear',
    price: 980,
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description: 'Classic leather ankle boots with a modern edge. Handcrafted in Italy from premium calfskin.',
    details: [
      'Premium calfskin leather',
      'Leather sole',
      'Block heel 5cm',
      'Made in Italy',
      'True to size'
    ],
    sizes: ['36', '37', '38', '39', '40', '41'],
    colors: ['Black', 'Brown'],
    inStock: true,
    featured: false,
    newArrival: false,
  },
];

export const categories = [
  'All',
  'Outerwear',
  'Dresses',
  'Suiting',
  'Accessories',
  'Knitwear',
  'Bottoms',
  'Tops',
  'Footwear',
];
