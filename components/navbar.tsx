"use client"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { Menu, X, ShoppingCart, User, ChevronDown, LogOut } from "lucide-react"
import { useCart } from '@/components/cart-provider'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { getCartCount } = useCart()
  const userMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user')
      if (userData) {
        setUser(JSON.parse(userData))
      }
    }

    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('cart')
    setUser(null)
    setUserMenuOpen(false)
    window.location.href = '/'
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">DL</span>
            </div>
            <span className="font-serif text-xl font-semibold text-gray-900 hidden sm:inline">
              The Dorze Loom
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-gray-700 hover:text-green-600 transition font-medium">
              Shop
            </Link>
            <Link href="/artisan" className="text-gray-700 hover:text-green-600 transition font-medium">
              Our Artisan
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-green-600 transition font-medium">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-green-600 transition font-medium">
              Contact
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <Link href="/cart" className="relative p-2">
              <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-green-600 transition" />
              <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {getCartCount()}
              </span>
            </Link>

            {/* Auth Section */}
            {user ? (
              <div className="flex items-center gap-4">
                {/* Role-based links */}
                {user.role === 'admin' && (
                  <Link 
                    href="/admin/dashboard" 
                    className="text-sm text-green-600 hover:text-green-700 font-medium hidden lg:block"
                  >
                    Admin Dashboard
                  </Link>
                )}
                {user.role === 'artisan' && (
                  <Link 
                    href="/artisan/dashboard" 
                    className="text-sm text-green-600 hover:text-green-700 font-medium hidden lg:block"
                  >
                    My Products
                  </Link>
                )}

                {/* User Menu */}
                <div className="relative" ref={userMenuRef}>
                  <button 
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition p-2 rounded-lg hover:bg-gray-50"
                  >
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-semibold text-sm">
                        {user.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="hidden sm:block font-medium">{user.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                        <span className="inline-block mt-1 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full capitalize">
                          {user.role}
                        </span>
                      </div>
                      
                      <Link 
                        href="/profile" 
                        className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        My Profile
                      </Link>
                      
                      <Link 
                        href="/orders" 
                        className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <ShoppingCart className="w-4 h-4" />
                        My Orders
                      </Link>

                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link 
                  href="/login" 
                  className="text-gray-700 hover:text-green-600 transition font-medium hidden sm:block"
                >
                  Sign In
                </Link>
                <Link 
                  href="/register" 
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium text-sm"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden text-gray-700 hover:text-green-600 transition p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gray-200 mt-2 pt-4">
            <Link 
              href="/shop" 
              className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Shop
            </Link>
            <Link 
              href="/artisan" 
              className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Our Artisan
            </Link>
            <Link 
              href="/about" 
              className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition font-medium"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>

            {/* Mobile Auth Links */}
            {user ? (
              <>
                <div className="border-t border-gray-200 mt-2 pt-2">
                  <Link 
                    href="/profile" 
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    My Profile
                  </Link>
                  <Link 
                    href="/orders" 
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    My Orders
                  </Link>
                  {user.role === 'admin' && (
                    <Link 
                      href="/admin/dashboard" 
                      className="block px-4 py-3 text-green-600 hover:bg-green-50 rounded-lg transition font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  {user.role === 'artisan' && (
                    <Link 
                      href="/artisan/dashboard" 
                      className="block px-4 py-3 text-green-600 hover:bg-green-50 rounded-lg transition font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      My Products
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition font-medium"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="border-t border-gray-200 mt-2 pt-2 space-y-2">
                <Link 
                  href="/login" 
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition font-medium text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </Link>
                <Link 
                  href="/register" 
                  className="block px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}