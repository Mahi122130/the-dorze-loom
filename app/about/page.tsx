export default function AboutPage() {
  return (
    <div className="w-full">
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About The Dorze Loom</h1>
          <p className="text-xl opacity-90">
            Preserving Ethiopian weaving heritage, one thread at a time
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-6">
              The Dorze Loom was born from a passion to preserve and share the rich textile heritage 
              of Ethiopia with the world. Founded in collaboration with master artisan Amina, our 
              platform brings authentic, handwoven Ethiopian textiles directly to global audiences.
            </p>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              To empower Ethiopian artisans by providing a sustainable marketplace for their 
              traditional crafts while educating the world about the cultural significance and 
              artistry behind each handwoven piece.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Cultural Preservation</h3>
                <p className="text-gray-600">
                  Each textile tells a story of Ethiopian heritage, preserving patterns and 
                  techniques passed down through generations.
                </p>
              </div>
              <div className="bg-yellow-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Artisan Empowerment</h3>
                <p className="text-gray-600">
                  Direct partnership with artisans ensures fair compensation and sustainable 
                  livelihoods for weaving communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}