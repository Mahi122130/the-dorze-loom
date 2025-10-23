import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ShoppingCart, Check } from "lucide-react"
import { getProductById, products } from "@/lib/products"
import { notFound } from "next/navigation"

interface ProductDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    return { title: "Product Not Found" }
  }

  return {
    title: `${product.name} - The Dorze Loom`,
    description: product.description,
  }
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  // Get related products from same category
  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  return (
    <div className="w-full">
      {/* Breadcrumb */}
      <div className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/shop" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition">
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </Link>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Image */}
            <div className="relative h-96 md:h-full min-h-96">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover rounded-lg"
                priority
              />
            </div>

            {/* Details */}
            <div>
              <h1 className="font-serif text-4xl font-bold text-foreground mb-4">{product.name}</h1>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-primary">${product.price}</span>
                {product.inStock ? (
                  <span className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-lg">
                    <Check className="w-4 h-4" />
                    In Stock
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-lg">
                    Out of Stock
                  </span>
                )}
              </div>

              <p className="text-lg text-muted-foreground mb-8">{product.longDescription}</p>

              {/* Materials */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-3">Materials & Craftsmanship</h3>
                <ul className="space-y-2">
                  {product.materials.map((material, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                      <span className="w-2 h-2 bg-primary rounded-full" />
                      {material}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dimensions */}
              {product.dimensions && (
                <div className="mb-8">
                  <h3 className="font-semibold text-foreground mb-2">Dimensions</h3>
                  <p className="text-muted-foreground">{product.dimensions}</p>
                </div>
              )}

              {/* Add to Cart */}
              <button
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition font-semibold text-lg disabled:opacity-50"
                disabled={!product.inStock}
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>

              {/* Care Instructions */}
              <div className="mt-8 p-4 bg-secondary/5 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">Care Instructions</h3>
                <p className="text-sm text-muted-foreground">
                  Hand wash in cool water with mild soap. Lay flat to dry. Do not bleach. Iron on low heat if needed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-secondary/5 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/shop/${relatedProduct.id}`}>
                  <div className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition cursor-pointer">
                    <div className="relative h-64 bg-muted">
                      <Image
                        src={relatedProduct.image || "/placeholder.svg"}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold text-lg text-foreground mb-2">{relatedProduct.name}</h3>
                      <p className="text-primary font-bold text-lg">${relatedProduct.price}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
