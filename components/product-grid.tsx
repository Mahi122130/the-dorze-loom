"use client";

import ProductCard from "./product-card";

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

interface ProductGridProps {
  viewMode?: "grid" | "list";
}

// Mock products data
const mockProducts: Product[] = [
  {
    id: "1",
    title: "Traditional Ethiopian Scarf",
    price: 45.99,
    description: "Handwoven scarf with traditional Ethiopian patterns, made from premium cotton.",
    category: "Scarves & Shawls",
    inStock: true,
    images: [],
    rating: 4.8,
    reviewCount: 24
  },
  {
    id: "2",
    title: "Handwoven Table Runner",
    price: 89.99,
    description: "Elegant table runner featuring intricate geometric patterns, perfect for special occasions.",
    category: "Home Decor",
    inStock: true,
    images: [],
    rating: 4.9,
    reviewCount: 18
  },
  {
    id: "3",
    title: "Cultural Pattern Blanket",
    price: 120.00,
    description: "Warm and cozy blanket with traditional cultural motifs, ideal for cold evenings.",
    category: "Blankets",
    inStock: false,
    images: [],
    rating: 4.7,
    reviewCount: 32
  },
  {
    id: "4",
    title: "Ethiopian Cotton Shawl",
    price: 55.50,
    description: "Lightweight shawl with beautiful border patterns, versatile for various occasions.",
    category: "Scarves & Shawls",
    inStock: true,
    images: [],
    rating: 4.6,
    reviewCount: 15
  },
  {
    id: "5",
    title: "Traditional Gabi Cloth",
    price: 75.00,
    description: "Authentic Gabi cloth used in Ethiopian ceremonies, made with traditional techniques.",
    category: "Traditional Clothing",
    inStock: true,
    images: [],
    rating: 5.0,
    reviewCount: 12
  },
  {
    id: "6",
    title: "Woven Basket Set",
    price: 35.99,
    description: "Set of three handwoven baskets perfect for home organization and decoration.",
    category: "Home Decor",
    inStock: true,
    images: [],
    rating: 4.4,
    reviewCount: 8
  }
];

export default function ProductGrid({ viewMode = "grid" }: ProductGridProps) {
  return (
    <div>
      {/* Results Count */}
      <div className="flex justify-between items-center mb-8">
        <p className="text-gray-600">
          Showing <span className="font-semibold">{mockProducts.length}</span> products
        </p>
      </div>

      {/* Products Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {mockProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex gap-6">
                {/* Product Image */}
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-500">Product Image</span>
                </div>
                
                {/* Product Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.title}</h3>
                  <p className="text-gray-600 mb-3">{product.description}</p>
                  
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-2xl font-bold text-green-600">${product.price}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      product.inStock 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-sm ${
                            star <= Math.floor(product.rating)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {product.rating} ({product.reviewCount} reviews)
                    </span>
                  </div>

                  <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="bg-white text-green-600 border border-green-600 px-8 py-3 rounded-lg hover:bg-green-50 transition-colors font-semibold">
          Load More Products
        </button>
      </div>
    </div>
  );
}