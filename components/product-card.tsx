"use client";

import { useCart } from '@/components/cart-provider';
import Link from 'next/link';
import { Star, Heart, Check } from 'lucide-react';
import { useState } from 'react';

interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  category: string;
  inStock: boolean;
  images: string[];
  rating: number;
  reviewCount: number;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!product.inStock) return;
    
    setIsAdding(true);
    
    try {
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        quantity: 1,
        image: ''
      });
      
      // Show success feedback
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition-shadow group">
      <Link href={`/product/${product.id}`}>
        <div className="aspect-square bg-gray-200 flex items-center justify-center relative">
          <span className="text-gray-500">Product Image</span>
          <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
            <Heart className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </Link>
      
      <div className="p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 mb-2 hover:text-green-600 transition-colors line-clamp-2">
            {product.title}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3 h-3 ${
                  star <= Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">({product.reviewCount})</span>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-green-600">${product.price}</span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            product.inStock 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock || isAdding || showSuccess}
            className={`flex-1 py-2 rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2 ${
              showSuccess 
                ? 'bg-green-500 text-white' 
                : product.inStock 
                  ? 'bg-green-600 text-white hover:bg-green-700' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {showSuccess ? (
              <>
                <Check className="w-4 h-4" />
                Added!
              </>
            ) : isAdding ? (
              'Adding...'
            ) : product.inStock ? (
              'Add to Cart'
            ) : (
              'Out of Stock'
            )}
          </button>
          <Link 
            href={`/product/${product.id}`}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center justify-center"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}