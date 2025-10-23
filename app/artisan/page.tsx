"use client";

import { useState } from "react";
import { Star, Award, Users, Clock, Heart, Share2, MapPin } from "lucide-react";

export default function ArtisanPage() {
  const [activeTab, setActiveTab] = useState("story");

  const artisanData = {
    name: "Amina Mohammed",
    title: "Master Weaver & Textile Artist",
    location: "Addis Ababa, Ethiopia",
    experience: "25+ years",
    productsSold: 1500,
    rating: 4.9,
    reviewCount: 287,
    story: `Amina Mohammed comes from a long line of weavers in the Dorze community of southern Ethiopia. She learned the art of traditional weaving from her grandmother at the age of 8, sitting by the large wooden looms that have been in her family for generations.

Growing up in the weaving village of Chencha, Amina mastered the intricate patterns and techniques that make Ethiopian textiles so unique. Each piece she creates tells a story - from the geometric patterns representing family heritage to the colorful motifs inspired by Ethiopia's natural beauty.

For over 25 years, Amina has dedicated her life to preserving these ancient weaving techniques while adapting them to contemporary designs. Her work has been featured in cultural exhibitions across Africa and has found homes with collectors worldwide.

"Every thread I weave carries the spirit of my ancestors," Amina says. "When you own one of my pieces, you're not just buying fabric - you're becoming part of a story that spans generations."`,
    
    techniques: [
      {
        name: "Traditional Loom Weaving",
        description: "Using the same vertical looms that have been used for centuries in Ethiopia",
        icon: "🧵"
      },
      {
        name: "Natural Dye Extraction",
        description: "Creating vibrant colors from local plants, roots, and minerals",
        icon: "🌿"
      },
      {
        name: "Pattern Storytelling",
        description: "Weaving cultural symbols and family histories into each design",
        icon: "📖"
      },
      {
        name: "Hand Spinning",
        description: "Spinning cotton by hand to create the perfect texture for weaving",
        icon: "⚪"
      }
    ],

    achievements: [
      {
        title: "National Heritage Award",
        year: "2019",
        description: "Recognized for preserving traditional Ethiopian weaving techniques"
      },
      {
        title: "Women in Crafts Excellence",
        year: "2021", 
        description: "Awarded for empowering women through traditional crafts"
      },
      {
        title: "Sustainable Artisan Prize",
        year: "2022",
        description: "Honored for eco-friendly production methods"
      }
    ],

    workshop: {
      location: "Chencha Village, Southern Ethiopia",
      team: "8 family members",
      dailyOutput: "2-3 meters of fabric",
      materials: "100% Ethiopian cotton, natural dyes"
    },

    testimonials: [
      {
        name: "Sarah Johnson",
        location: "London, UK",
        comment: "Amina's scarves are absolute masterpieces. The quality and attention to detail are incredible. Each piece feels like it carries a story.",
        rating: 5
      },
      {
        name: "Marcus Chen",
        location: "Toronto, Canada", 
        comment: "I've collected textiles from around the world, but Amina's work stands out. The cultural authenticity and craftsmanship are unmatched.",
        rating: 5
      },
      {
        name: "Elena Rodriguez",
        location: "Madrid, Spain",
        comment: "The table runner I purchased has become the centerpiece of my dining room. Guests always ask about the beautiful Ethiopian patterns.",
        rating: 5
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Artisan Photo & Basic Info */}
            <div className="text-center lg:text-left">
              <div className="w-48 h-48 bg-white/20 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6 border-4 border-white/30">
                <div className="w-40 h-40 bg-white/30 rounded-full flex items-center justify-center">
                  <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-4xl">👩‍🎨</span>
                  </div>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{artisanData.name}</h1>
              <p className="text-xl opacity-90 mb-6">{artisanData.title}</p>
              
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
                <MapPin className="w-5 h-5 text-green-200" />
                <span className="text-green-100">{artisanData.location}</span>
              </div>
              
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-300 fill-current" />
                  <span className="font-semibold">{artisanData.rating}</span>
                  <span className="text-green-200">({artisanData.reviewCount} reviews)</span>
                </div>
              </div>

              <div className="flex gap-4 justify-center lg:justify-start">
                <button className="bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  Follow Artisan
                </button>
                <button className="bg-white/20 text-white px-6 py-3 rounded-lg hover:bg-white/30 transition-colors font-semibold flex items-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Share Profile
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
                <Clock className="w-8 h-8 text-green-200 mx-auto mb-2" />
                <div className="text-2xl font-bold">{artisanData.experience}</div>
                <div className="text-green-200 text-sm">Experience</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
                <Users className="w-8 h-8 text-green-200 mx-auto mb-2" />
                <div className="text-2xl font-bold">{artisanData.productsSold}+</div>
                <div className="text-green-200 text-sm">Products Sold</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
                <Award className="w-8 h-8 text-green-200 mx-auto mb-2" />
                <div className="text-2xl font-bold">3</div>
                <div className="text-green-200 text-sm">Awards</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
                <span className="text-2xl">🧵</span>
                <div className="text-2xl font-bold mt-2">4</div>
                <div className="text-green-200 text-sm">Techniques</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 border-b border-gray-200 mb-8">
            <button
              onClick={() => setActiveTab("story")}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === "story"
                  ? "border-green-600 text-green-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Her Story
            </button>
            <button
              onClick={() => setActiveTab("techniques")}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === "techniques"
                  ? "border-green-600 text-green-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Weaving Techniques
            </button>
            <button
              onClick={() => setActiveTab("workshop")}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === "workshop"
                  ? "border-green-600 text-green-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Workshop
            </button>
            <button
              onClick={() => setActiveTab("achievements")}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === "achievements"
                  ? "border-green-600 text-green-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Achievements
            </button>
            <button
              onClick={() => setActiveTab("testimonials")}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === "testimonials"
                  ? "border-green-600 text-green-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Testimonials
            </button>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-xl shadow-sm border p-8">
            {activeTab === "story" && (
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">The Story of Amina</h2>
                <div className="text-gray-600 leading-relaxed space-y-4">
                  {artisanData.story.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-50 p-6 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Cultural Mission</h3>
                    <p className="text-gray-600">
                      "My mission is to preserve our weaving heritage while sharing it with the world. 
                      Each piece I create helps keep our traditions alive for future generations."
                    </p>
                  </div>
                  <div className="bg-yellow-50 p-6 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Community Impact</h3>
                    <p className="text-gray-600">
                      Through her work, Amina supports 8 family members and trains young weavers 
                      in her community, ensuring these skills are passed on.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "techniques" && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Traditional Weaving Techniques</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {artisanData.techniques.map((technique, index) => (
                    <div key={index} className="bg-gray-50 p-6 rounded-lg border">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-3xl">{technique.icon}</span>
                        <h3 className="text-xl font-semibold text-gray-900">{technique.name}</h3>
                      </div>
                      <p className="text-gray-600">{technique.description}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-3">The Weaving Process</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-green-600">
                        <span className="text-green-600 font-bold">1</span>
                      </div>
                      <p className="font-semibold">Cotton Preparation</p>
                      <p className="text-gray-600 text-xs">Hand-spinning raw cotton</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-green-600">
                        <span className="text-green-600 font-bold">2</span>
                      </div>
                      <p className="font-semibold">Natural Dyeing</p>
                      <p className="text-gray-600 text-xs">Creating colors from plants</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-green-600">
                        <span className="text-green-600 font-bold">3</span>
                      </div>
                      <p className="font-semibold">Loom Weaving</p>
                      <p className="text-gray-600 text-xs">Traditional pattern creation</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-green-600">
                        <span className="text-green-600 font-bold">4</span>
                      </div>
                      <p className="font-semibold">Finishing</p>
                      <p className="text-gray-600 text-xs">Quality inspection & packaging</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "workshop" && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">The Workshop</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <div className="bg-gradient-to-br from-green-100 to-yellow-100 rounded-lg aspect-video flex items-center justify-center mb-6 border">
                      <div className="text-center">
                        <span className="text-6xl">🏠</span>
                        <p className="text-gray-600 mt-2">Workshop in Chencha Village</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between py-3 border-b border-gray-200">
                        <span className="font-semibold text-gray-700">Location</span>
                        <span className="text-gray-600">{artisanData.workshop.location}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-gray-200">
                        <span className="font-semibold text-gray-700">Team Size</span>
                        <span className="text-gray-600">{artisanData.workshop.team}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-gray-200">
                        <span className="font-semibold text-gray-700">Daily Production</span>
                        <span className="text-gray-600">{artisanData.workshop.dailyOutput}</span>
                      </div>
                      <div className="flex justify-between py-3">
                        <span className="font-semibold text-gray-700">Materials</span>
                        <span className="text-gray-600">{artisanData.workshop.materials}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Sustainable Practices</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <span className="text-green-600 text-xl">🌱</span>
                        <div>
                          <h4 className="font-semibold text-gray-900">Eco-friendly Dyes</h4>
                          <p className="text-gray-600 text-sm">Using natural plant-based dyes that are safe for the environment</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-green-600 text-xl">💧</span>
                        <div>
                          <h4 className="font-semibold text-gray-900">Water Conservation</h4>
                          <p className="text-gray-600 text-sm">Implementing water-saving techniques in the dyeing process</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-green-600 text-xl">👥</span>
                        <div>
                          <h4 className="font-semibold text-gray-900">Fair Trade</h4>
                          <p className="text-gray-600 text-sm">Ensuring fair wages and good working conditions for all team members</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-green-600 text-xl">♻️</span>
                        <div>
                          <h4 className="font-semibold text-gray-900">Zero Waste</h4>
                          <p className="text-gray-600 text-sm">Repurposing fabric scraps into smaller products</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "achievements" && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Awards & Recognition</h2>
                <div className="space-y-6">
                  {artisanData.achievements.map((achievement, index) => (
                    <div key={index} className="bg-gradient-to-r from-green-50 to-white p-6 rounded-lg border border-green-100">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">{achievement.title}</h3>
                          <p className="text-gray-600">{achievement.description}</p>
                        </div>
                        <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          {achievement.year}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                  <h3 className="font-semibold text-gray-900 mb-3">Featured In</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div className="bg-white p-4 rounded-lg border">
                      <span className="text-2xl">📰</span>
                      <p className="text-sm font-semibold mt-2">Ethiopian Arts Journal</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border">
                      <span className="text-2xl">🎨</span>
                      <p className="text-sm font-semibold mt-2">African Craft Magazine</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border">
                      <span className="text-2xl">🏛️</span>
                      <p className="text-sm font-semibold mt-2">National Museum Exhibit</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border">
                      <span className="text-2xl">🌍</span>
                      <p className="text-sm font-semibold mt-2">UNESCO Craft Heritage</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "testimonials" && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Customer Testimonials</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {artisanData.testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < testimonial.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-600 mb-4 italic">"{testimonial.comment}"</p>
                      <div className="border-t border-gray-100 pt-3">
                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.location}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 text-center">
                  <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    View Amina's Products
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Support Traditional Craftsmanship</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            When you purchase from Amina, you're not just buying a beautiful textile - 
            you're helping preserve ancient weaving traditions and support artisan communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              Explore Amina's Collection
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-semibold">
              Learn About Ethiopian Weaving
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}