import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">The Dorze Loom</h3>
            <p className="text-sm opacity-90">Handwoven Ethiopian textiles celebrating heritage and craftsmanship.</p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="hover:text-accent transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=scarves" className="hover:text-accent transition">
                  Scarves
                </Link>
              </li>
              <li>
                <Link href="/shop?category=wraps" className="hover:text-accent transition">
                  Wraps
                </Link>
              </li>
              <li>
                <Link href="/shop?category=home" className="hover:text-accent transition">
                  Home Decor
                </Link>
              </li>
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h4 className="font-semibold mb-4">Learn</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/artisan" className="hover:text-accent transition">
                  About Amina
                </Link>
              </li>
              <li>
                <Link href="/heritage" className="hover:text-accent transition">
                  Heritage
                </Link>
              </li>
              <li>
                <Link href="/workshops" className="hover:text-accent transition">
                  Workshops
                </Link>
              </li>
              <li>
                <Link href="/loom" className="hover:text-accent transition">
                  Virtual Loom
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:hello@dorzloom.com" className="hover:text-accent transition">
                  hello@dorzloom.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+251911234567" className="hover:text-accent transition">
                  +251 911 234 567
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Dorze Village, Ethiopia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-75">
            <p>&copy; 2025 The Dorze Loom. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-accent transition">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-accent transition">
                Terms
              </Link>
              <Link href="/shipping" className="hover:text-accent transition">
                Shipping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
