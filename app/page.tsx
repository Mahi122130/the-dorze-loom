import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to The Dorze Loom
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience the beauty of traditional Ethiopian handwoven textiles
          </p>
          <Link 
            href="/shop" 
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">Handcrafted</h3>
              <p className="text-gray-600">Each piece is meticulously handwoven by skilled artisans</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">Traditional</h3>
              <p className="text-gray-600">Preserving centuries-old Ethiopian weaving techniques</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">Sustainable</h3>
              <p className="text-gray-600">Eco-friendly materials and ethical production</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}