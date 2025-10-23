import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata = {
  title: "Dorze Heritage - The Dorze Loom",
  description: "Explore the rich history and cultural significance of Dorze weaving traditions",
}

export default function HeritagePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary/10 to-background py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Dorze Heritage</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Centuries of tradition woven into every thread
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-full">
              <Image src="/dorze-village-ethiopia-landscape-mountains.jpg" alt="Dorze Village" fill className="object-cover rounded-lg" />
            </div>
            <div>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">The Dorze People</h2>
              <p className="text-lg text-muted-foreground mb-6 text-balance">
                The Dorze people inhabit the highlands of southern Ethiopia, in the Gamo Gofa Zone. For centuries, they
                have been renowned throughout the region for their exceptional weaving skills and distinctive textile
                patterns.
              </p>
              <p className="text-lg text-muted-foreground mb-6 text-balance">
                Living in the misty mountains, the Dorze developed weaving not just as a craft, but as a way of life.
                The patterns they create reflect their connection to the land, their spiritual beliefs, and their
                community values. Each design carries meaning and tells stories passed down through generations.
              </p>
              <p className="text-lg text-muted-foreground text-balance">
                Today, the Dorze continue to preserve their weaving traditions while adapting to the modern world,
                ensuring that their cultural heritage remains vibrant and relevant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Patterns & Meanings */}
      <section className="bg-secondary/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">Traditional Patterns</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Pattern 1 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-64 bg-muted">
                <Image src="/dorze-geometric-pattern-textile-design.jpg" alt="Geometric Pattern" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-xl text-foreground mb-3">Geometric Patterns</h3>
                <p className="text-muted-foreground mb-4">
                  Intricate geometric designs represent the connection between earth and sky, symbolizing balance and
                  harmony in the universe.
                </p>
                <p className="text-sm text-muted-foreground italic">
                  Each angle and intersection holds spiritual significance in Dorze cosmology.
                </p>
              </div>
            </div>

            {/* Pattern 2 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-64 bg-muted">
                <Image src="/dorze-stripe-pattern-textile-traditional.jpg" alt="Stripe Pattern" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-xl text-foreground mb-3">Stripe Patterns</h3>
                <p className="text-muted-foreground mb-4">
                  Bold stripes in contrasting colors represent the flow of rivers and the layers of the mountains that
                  define the Dorze landscape.
                </p>
                <p className="text-sm text-muted-foreground italic">
                  The width and spacing of stripes vary based on the weaver's personal style and the occasion.
                </p>
              </div>
            </div>

            {/* Pattern 3 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-64 bg-muted">
                <Image src="/dorze-diamond-pattern-textile-weaving.jpg" alt="Diamond Pattern" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-xl text-foreground mb-3">Diamond Patterns</h3>
                <p className="text-muted-foreground mb-4">
                  Diamond shapes symbolize protection and strength, often worn during important ceremonies and
                  celebrations.
                </p>
                <p className="text-sm text-muted-foreground italic">
                  These patterns are particularly significant in wedding textiles and ceremonial garments.
                </p>
              </div>
            </div>

            {/* Pattern 4 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-sm">
              <div className="relative h-64 bg-muted">
                <Image src="/dorze-floral-inspired-pattern-textile.jpg" alt="Floral Pattern" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-xl text-foreground mb-3">Floral Motifs</h3>
                <p className="text-muted-foreground mb-4">
                  Inspired by the wildflowers of the Ethiopian highlands, floral patterns represent growth, renewal, and
                  the beauty of nature.
                </p>
                <p className="text-sm text-muted-foreground italic">
                  Each flower design is unique to the weaver and their personal interpretation of nature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Colors & Dyes */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">Natural Dyes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-burgundy rounded-full mx-auto mb-6" />
              <h3 className="font-semibold text-lg text-foreground mb-3">Burgundy & Red</h3>
              <p className="text-muted-foreground">
                Derived from madder root and other plants, these warm tones represent passion, strength, and vitality.
              </p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gold rounded-full mx-auto mb-6" />
              <h3 className="font-semibold text-lg text-foreground mb-3">Gold & Yellow</h3>
              <p className="text-muted-foreground">
                Created from turmeric and other natural sources, gold represents prosperity, wisdom, and spiritual
                enlightenment.
              </p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-navy rounded-full mx-auto mb-6" />
              <h3 className="font-semibold text-lg text-foreground mb-3">Navy & Indigo</h3>
              <p className="text-muted-foreground">
                Indigo dye creates deep blues that symbolize the night sky, mystery, and the connection to the divine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Significance */}
      <section className="bg-secondary/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">Cultural Significance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card rounded-lg p-8 shadow-sm">
              <h3 className="font-semibold text-xl text-foreground mb-4">Ceremonies & Celebrations</h3>
              <p className="text-muted-foreground mb-4">
                Dorze textiles play a central role in weddings, coming-of-age ceremonies, and religious celebrations.
                Specific patterns and colors are chosen based on the significance of the occasion.
              </p>
              <p className="text-muted-foreground">
                A bride's wedding shawl is often a masterpiece that takes months to weave, representing the family's
                pride and the weaver's skill.
              </p>
            </div>
            <div className="bg-card rounded-lg p-8 shadow-sm">
              <h3 className="font-semibold text-xl text-foreground mb-4">Daily Life & Identity</h3>
              <p className="text-muted-foreground mb-4">
                Beyond ceremonies, Dorze textiles are woven into everyday life. They serve as clothing, blankets, and
                decorative elements that reflect personal identity and social status.
              </p>
              <p className="text-muted-foreground">
                The way a person wears their textile—the colors chosen, the patterns selected—communicates their
                heritage, values, and place within the community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preservation */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent/10 rounded-lg p-8 md:p-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Preserving the Tradition</h2>
            <p className="text-lg text-muted-foreground mb-6 text-balance">
              In a rapidly changing world, the Dorze weaving tradition faces challenges. Young people are drawn to urban
              centers and modern opportunities, and traditional skills risk being lost.
            </p>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              By supporting Dorze weavers and choosing handcrafted textiles, you become part of a global movement to
              preserve this precious cultural heritage. Every purchase directly supports artisans and ensures that these
              traditions continue to thrive for generations to come.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              Support the Tradition
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
