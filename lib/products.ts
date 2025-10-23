export interface Product {
  id: string
  name: string
  category: "scarves" | "wraps" | "home"
  price: number
  image: string
  description: string
  longDescription: string
  materials: string[]
  dimensions?: string
  inStock: boolean
}

export const products: Product[] = [
  {
    id: "scarf-001",
    name: "Traditional Dorze Scarf",
    category: "scarves",
    price: 55,
    image: "/ethiopian-scarf-traditional-pattern.jpg",
    description: "Authentic hand-dyed scarf with traditional Dorze patterns",
    longDescription:
      "This beautiful scarf features the iconic Dorze weaving patterns passed down through generations. Hand-dyed using natural materials, each piece is unique and tells a story of Ethiopian heritage.",
    materials: ["100% Cotton", "Hand-dyed", "Hand-woven"],
    inStock: true,
  },
  {
    id: "scarf-002",
    name: "Indigo Heritage Scarf",
    category: "scarves",
    price: 65,
    image: "/indigo-dyed-ethiopian-scarf.jpg",
    description: "Deep indigo-dyed scarf with geometric patterns",
    longDescription:
      "Crafted with traditional indigo dyeing techniques, this scarf showcases geometric patterns inspired by Ethiopian textile traditions. Perfect for any season.",
    materials: ["100% Cotton", "Natural indigo dye", "Hand-woven"],
    inStock: true,
  },
  {
    id: "wrap-001",
    name: "Ethiopian Cotton Wrap",
    category: "wraps",
    price: 85,
    image: "/ethiopian-wrap-textile-colorful.jpg",
    description: "Versatile wrap perfect for any occasion, woven with natural fibers",
    longDescription:
      "This versatile wrap can be worn as a shawl, dress, or decorative piece. Made from premium cotton with traditional weaving techniques, it's both functional and beautiful.",
    materials: ["100% Cotton", "Hand-woven", "Natural dyes"],
    dimensions: "72 x 48 inches",
    inStock: true,
  },
  {
    id: "wrap-002",
    name: "Burgundy Heritage Wrap",
    category: "wraps",
    price: 120,
    image: "/burgundy-ethiopian-textile-wrap.jpg",
    description: "Premium wrap with rich burgundy tones and intricate patterns",
    longDescription:
      "This premium wrap features rich burgundy tones with intricate traditional patterns. A statement piece that brings Ethiopian heritage to any wardrobe.",
    materials: ["100% Cotton", "Hand-woven", "Natural dyes"],
    dimensions: "80 x 50 inches",
    inStock: true,
  },
  {
    id: "home-001",
    name: "Wall Hanging - Geometric",
    category: "home",
    price: 95,
    image: "/ethiopian-home-decor-textile-wall-hanging.jpg",
    description: "Wall hanging with geometric patterns for home decor",
    longDescription:
      "Transform your space with this stunning wall hanging featuring geometric patterns inspired by Ethiopian textile traditions. Perfect for adding cultural richness to any room.",
    materials: ["100% Cotton", "Hand-woven"],
    dimensions: "36 x 48 inches",
    inStock: true,
  },
  {
    id: "home-002",
    name: "Table Runner - Traditional",
    category: "home",
    price: 75,
    image: "/ethiopian-table-runner-textile.jpg",
    description: "Traditional table runner with authentic Dorze patterns",
    longDescription:
      "Add elegance to your dining table with this traditional table runner featuring authentic Dorze weaving patterns. Each piece is handcrafted with attention to detail.",
    materials: ["100% Cotton", "Hand-woven"],
    dimensions: "60 x 14 inches",
    inStock: true,
  },
  {
    id: "home-003",
    name: "Decorative Pillow Cover",
    category: "home",
    price: 65,
    image: "/ethiopian-pillow-cover-textile.jpg",
    description: "Handwoven pillow cover with traditional patterns",
    longDescription:
      "Bring comfort and style to your home with this handwoven pillow cover. Features traditional Ethiopian patterns and is perfect for any interior design style.",
    materials: ["100% Cotton", "Hand-woven"],
    dimensions: "18 x 18 inches",
    inStock: true,
  },
]

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}
