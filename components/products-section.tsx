// components/products-section.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useCartStore } from '@/store/cart-store';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  hoverImage?: string;
  description: string;
  category: string;
  badge?: string;
  colors?: string[];
  sizes?: string[];
  rating: number;
  reviews: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Void Black',
    price: 299,
    originalPrice: 349,
    image: '/images/products/void-black-1.jpg',
    hoverImage: '/images/products/void-black-2.jpg',
    description: 'Premium diffraction glasses with ultimate clarity',
    category: 'Best Sellers',
    badge: 'Best Seller',
    colors: ['#000000', '#1a1a1a', '#333333'],
    sizes: ['S', 'M', 'L'],
    rating: 4.9,
    reviews: 128,
  },
  {
    id: 2,
    name: 'Neon Blue',
    price: 279,
    image: '/images/products/neon-blue-1.jpg',
    hoverImage: '/images/products/neon-blue-2.jpg',
    description: 'Electric blue frames for the bold',
    category: 'New Arrivals',
    badge: 'New',
    colors: ['#3b82f6', '#06b6d4', '#8b5cf6'],
    sizes: ['S', 'M', 'L'],
    rating: 4.8,
    reviews: 96,
  },
  {
    id: 3,
    name: 'Laser Red',
    price: 289,
    originalPrice: 329,
    image: '/images/products/laser-red-1.jpg',
    hoverImage: '/images/products/laser-red-2.jpg',
    description: 'Intense red for maximum impact',
    category: 'Best Sellers',
    badge: 'Sale',
    colors: ['#ef4444', '#f97316', '#dc2626'],
    sizes: ['S', 'M', 'L'],
    rating: 4.7,
    reviews: 84,
  },
  {
    id: 4,
    name: 'Plasma Purple',
    price: 319,
    image: '/images/products/plasma-purple-1.jpg',
    hoverImage: '/images/products/plasma-purple-2.jpg',
    description: 'Deep purple with holographic finish',
    category: 'Premium',
    colors: ['#8b5cf6', '#a855f7', '#c084fc'],
    sizes: ['S', 'M', 'L'],
    rating: 5.0,
    reviews: 156,
  },
  {
    id: 5,
    name: 'Cyber Green',
    price: 269,
    image: '/images/products/cyber-green-1.jpg',
    hoverImage: '/images/products/cyber-green-2.jpg',
    description: 'Toxic green for the rave scene',
    category: 'New Arrivals',
    badge: 'New',
    colors: ['#22c55e', '#10b981', '#84cc16'],
    sizes: ['S', 'M', 'L'],
    rating: 4.6,
    reviews: 72,
  },
  {
    id: 6,
    name: 'Phantom White',
    price: 299,
    originalPrice: 349,
    image: '/images/products/phantom-white-1.jpg',
    hoverImage: '/images/products/phantom-white-2.jpg',
    description: 'Clean white with iridescent lenses',
    category: 'Best Sellers',
    colors: ['#ffffff', '#f3f4f6', '#e5e7eb'],
    sizes: ['S', 'M', 'L'],
    rating: 4.8,
    reviews: 203,
  },
];

const categories = ['All', 'Best Sellers', 'New Arrivals', 'Premium'];

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const addToCart = useCartStore((state) => state.addToCart);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleAddToCart = (product: Product) => {
    addToCart({
      ...product,
      selectedColor: selectedColor || product.colors?.[0],
      selectedSize: selectedSize || product.sizes?.[0],
    });
    
    // Reset selections
    setSelectedColor('');
    setSelectedSize('');
    setQuickViewProduct(null);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-600'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section id="products" className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-bold text-white md:text-6xl">
            Best Sellers
          </h2>
          <p className="mt-4 text-xl text-gray-400">
            Premium diffraction glasses for every vibe
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 flex flex-wrap justify-center gap-4"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-white text-black'
                  : 'border border-white/20 text-white hover:border-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-2xl bg-zinc-900/50 backdrop-blur-sm border border-white/5">
                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                        product.badge === 'Sale' 
                          ? 'bg-red-500 text-white' 
                          : product.badge === 'New'
                          ? 'bg-green-500 text-white'
                          : 'bg-white text-black'
                      }`}>
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Image Container */}
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {product.hoverImage && (
                      <Image
                        src={product.hoverImage}
                        alt={`${product.name} alternate view`}
                        fill
                        className="absolute inset-0 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                    )}
                    
                    {/* Overlay Actions */}
                    <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-black backdrop-blur-sm transition-transform hover:scale-105"
                      >
                        Quick View
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-white">{product.name}</h3>
                        <p className="mt-1 text-sm text-gray-400">{product.description}</p>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex">{renderStars(product.rating)}</div>
                      <span className="text-sm text-gray-400">({product.reviews})</span>
                    </div>

                    {/* Colors */}
                    {product.colors && (
                      <div className="mt-4 flex gap-2">
                        {product.colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className="h-6 w-6 rounded-full border-2 border-white/20 transition-transform hover:scale-110"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    )}

                    {/* Price & Add to Cart */}
                    <div className="mt-6 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-white">
                          ${product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition-all hover:scale-105 hover:bg-gray-200"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <button className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-white transition-all hover:bg-white hover:text-black">
            View All Products
            <svg 
              className="h-5 w-5 transition-transform group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </motion.div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setQuickViewProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-zinc-900 p-8"
            >
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid gap-8 md:grid-cols-2">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src={quickViewProduct.image}
                    alt={quickViewProduct.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-white">{quickViewProduct.name}</h3>
                  <p className="mt-2 text-gray-400">{quickViewProduct.description}</p>
                  
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex">{renderStars(quickViewProduct.rating)}</div>
                    <span className="text-gray-400">({quickViewProduct.reviews} reviews)</span>
                  </div>

                  <div className="mt-6">
                    <span className="text-4xl font-bold text-white">${quickViewProduct.price}</span>
                    {quickViewProduct.originalPrice && (
                      <span className="ml-3 text-xl text-gray-500 line-through">
                        ${quickViewProduct.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Size Selection */}
                  {quickViewProduct.sizes && (
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-white">Size</h4>
                      <div className="mt-2 flex gap-2">
                        {quickViewProduct.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                              selectedSize === size
                                ? 'bg-white text-black'
                                : 'border border-white/20 text-white hover:border-white'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Color Selection */}
                  {quickViewProduct.colors && (
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-white">Color</h4>
                      <div className="mt-2 flex gap-3">
                        {quickViewProduct.colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                              selectedColor === color ? 'border-white' : 'border-transparent'
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => handleAddToCart(quickViewProduct)}
                    className="mt-8 w-full rounded-full bg-white py-4 text-lg font-bold text-black transition-transform hover:scale-105"
                  >
                    Add to Cart - ${quickViewProduct.price}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}