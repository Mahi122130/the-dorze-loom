"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Star, Heart, Share2, Truck, Shield, RotateCcw, ChevronLeft } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import Link from "next/link";

// Mock product data - in real app, this would come from an API based on the ID
const mockProducts = {
  "1": {
    id: "1",
    title: "Traditional Ethiopian Scarf",
    price: 45.99,
    description: "This beautifully handwoven scarf features traditional Ethiopian patterns passed down through generations. Made from 100% premium Ethiopian cotton, each piece is unique and tells a story of cultural heritage.",
    longDescription: "Crafted by master artisans in the highlands of Ethiopia, this scarf represents centuries of weaving tradition. The intricate patterns are inspired by ancient Ethiopian symbols and natural elements. The soft, breathable cotton makes it perfect for all seasons, while the vibrant colors are achieved using natural dyes sourced from local plants.",
    category: "Scarves & Shawls",
    inStock: true,
    images: [],
    rating: 4.8,
    reviewCount: 24,
    features: [
      "100% Premium Ethiopian Cotton",
      "Handwoven by Master Artisans",
      "Traditional Cultural Patterns",
      "Natural Plant-based Dyes",
      "Machine Wash Cold",
      "Made in Ethiopia"
    ],
    dimensions: "180cm x 60cm",
    weight: "200g",
    careInstructions: "Machine wash cold with similar colors. Tumble dry low. Do not bleach. Iron on low heat."
  },
  "2": {
    id: "2",
    title: "Handwoven Table Runner",
    price: 89.99,
    description: "Elegant table runner featuring intricate geometric patterns, perfect for special occasions and everyday dining.",
    longDescription: "This exquisite table runner showcases the skill of Ethiopian weavers with its complex geometric designs. Each pattern tells a story of Ethiopian heritage and craftsmanship. The durable yet soft fabric makes it perfect for both formal dinners and casual meals.",
    category: "Home Decor",
    inStock: true,
    images: [],
    rating: 4.9,
    reviewCount: 18,
    features: [
      "Traditional Geometric Patterns",
      "Durable Cotton Fabric",
      "Handwoven Craftsmanship",
      "Easy to Clean",
      "Versatile Design",
      "Ethical Production"
    ],
    dimensions: "200cm x 40cm",
    weight: "300g",
    careInstructions: "Hand wash recommended. Lay flat to dry. Iron on medium heat."
  },
  "3": {
    id: "3",
    title: "Cultural Pattern Blanket",
    price: 120.00,
    description: "Warm and cozy blanket with traditional cultural motifs, ideal for cold evenings and home decoration.",
    longDescription: "Wrap yourself in tradition with this beautifully crafted blanket featuring authentic Ethiopian motifs. The thick, warm fabric provides exceptional comfort while the vibrant patterns add a touch of cultural elegance to any room. Perfect for cozy nights or as a decorative throw.",
    category: "Blankets",
    inStock: true,
    images: [],
    rating: 4.7,
    reviewCount: 32,
    features: [
      "Extra Warmth & Comfort",
      "Traditional Ethiopian Motifs",
      "Premium Quality Wool Blend",
      "Double-Stitched Edges",
      "Versatile Home Decor",
      "Handcrafted Quality"
    ],
    dimensions: "150cm x 200cm",
    weight: "1200g",
    careInstructions: "Dry clean recommended. Do not machine wash. Avoid direct sunlight."
  }
};

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const { addToCart } = useCart();

  // Get product data based on ID
  const product = mockProducts[productId as keyof typeof mockProducts];

  // If product not found, show error
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <Link href="/shop" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    setIsAddingToCart(true);
    
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: quantity,
      image: ""
    });
    
    // Show success feedback
    setTimeout(() => {
      setIsAddingToCart(false);
    }, 1000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // Redirect to checkout after a brief delay to allow cart update
    setTimeout(() => {
      router.push("/checkout");
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center text-sm text-gray-600">
            <Link href="/" className="hover:text-green-600 flex items-center gap-1">
              <ChevronLeft className="w-4 h-4" />
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:text-green-600">Shop</Link>
            <span className="mx-2">/</span>
            <Link href={`/shop?category=${product.category}`} className="hover:text-green-600">{product.category}</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 truncate">{product.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Images */}
            <div>
              {/* Main Image */}
              <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg aspect-square mb-4 flex items-center justify-center border">
                <div className="text-center">
                  <div className="text-6xl mb-4">🧵</div>
                  <p className="text-gray-500">Product Image</p>
                </div>
              </div>
              
              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`bg-gradient-to-br from-green-50 to-yellow-50 rounded-lg aspect-square flex items-center justify-center border-2 ${
                      selectedImage === index ? 'border-green-600' : 'border-transparent'
                    } hover:border-green-400 transition-colors`}
                  >
                    <span className="text-gray-400 text-sm">Img {index}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="text-3xl font-bold text-green-600 mb-4">
                  ${product.price}
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Key Features:</h3>
                <ul className="grid grid-cols-1 gap-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <label className="font-semibold text-gray-900">Quantity:</label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-gray-50 text-gray-600 hover:text-gray-800"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 border-x border-gray-300 min-w-12 text-center font-semibold">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 hover:bg-gray-50 text-gray-600 hover:text-gray-800"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock || isAddingToCart}
                    className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    {isAddingToCart ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Adding...
                      </>
                    ) : (
                      'Add to Cart'
                    )}
                  </button>
                  
                  <button
                    onClick={handleBuyNow}
                    disabled={!product.inStock}
                    className="flex-1 bg-yellow-600 text-white py-3 px-6 rounded-lg hover:bg-yellow-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-semibold"
                  >
                    Buy Now
                  </button>
                  
                  <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Heart className="w-6 h-6 text-gray-600" />
                  </button>
                  
                  <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Share2 className="w-6 h-6 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <Truck className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Free Shipping</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">30-Day Returns</p>
                </div>
                <div className="text-center">
                  <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Secure Payment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="border-t border-gray-200">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab("description")}
                className={`px-8 py-4 font-semibold border-b-2 transition-colors ${
                  activeTab === "description"
                    ? "border-green-600 text-green-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab("details")}
                className={`px-8 py-4 font-semibold border-b-2 transition-colors ${
                  activeTab === "details"
                    ? "border-green-600 text-green-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                Details & Care
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`px-8 py-4 font-semibold border-b-2 transition-colors ${
                  activeTab === "reviews"
                    ? "border-green-600 text-green-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                Reviews ({product.reviewCount})
              </button>
            </div>

            <div className="p-8">
              {activeTab === "description" && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">Product Story</h3>
                  <p className="text-gray-600 leading-relaxed">{product.longDescription}</p>
                </div>
              )}

              {activeTab === "details" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold mb-3">Specifications</h4>
                    <dl className="space-y-2">
                      <div className="flex">
                        <dt className="w-32 text-gray-600">Dimensions:</dt>
                        <dd className="text-gray-900">{product.dimensions}</dd>
                      </div>
                      <div className="flex">
                        <dt className="w-32 text-gray-600">Weight:</dt>
                        <dd className="text-gray-900">{product.weight}</dd>
                      </div>
                      <div className="flex">
                        <dt className="w-32 text-gray-600">Material:</dt>
                        <dd className="text-gray-900">100% Ethiopian Cotton</dd>
                      </div>
                      <div className="flex">
                        <dt className="w-32 text-gray-600">Category:</dt>
                        <dd className="text-gray-900">{product.category}</dd>
                      </div>
                    </dl>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-3">Care Instructions</h4>
                    <p className="text-gray-600">{product.careInstructions}</p>
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-900">{product.rating}</div>
                      <div className="flex justify-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= Math.floor(product.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-sm text-gray-600">{product.reviewCount} reviews</div>
                    </div>
                  </div>
                  
                  <div className="text-center py-8">
                    <p className="text-gray-600">No reviews yet. Be the first to review this product!</p>
                    <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      Write a Review
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}