import { Heart, Lightbulb, Globe } from '../icons'

export default function AboutKaroStartup() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 rounded-3xl h-96 flex items-center justify-center shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-pink-500/10"></div>
            <div className="relative text-center">
              <div className="text-8xl mb-6 animate-bounce">📖</div>
              <p className="text-gray-700 font-bold text-xl">Sharing Founder Stories Across India</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
              About KaroStartup
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed font-light">
              KaroStartup is India's leading startup storytelling platform. We've shared thousands of founder stories, startup journeys, and success tales across India, inspiring the next generation of entrepreneurs.
            </p>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed font-light">
              Through Karo Pitch, we're taking our mission a step further—directly connecting ambitious founders with investors who can help turn their dreams into reality.
            </p>

            {/* Statistics Grid */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              <div className="bg-gradient-to-br from-indigo-50 to-pink-50 rounded-2xl p-6 border border-indigo-100 hover:border-indigo-300 transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-3xl mb-2">📖</div>
                <div className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent mb-1">5000+</div>
                <p className="text-sm text-gray-600 font-medium">Startup Stories</p>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-pink-50 rounded-2xl p-6 border border-indigo-100 hover:border-indigo-300 transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-3xl mb-2">👥</div>
                <div className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent mb-1">1M+</div>
                <p className="text-sm text-gray-600 font-medium">Community Reach</p>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-pink-50 rounded-2xl p-6 border border-indigo-100 hover:border-indigo-300 transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent mb-1">1000+</div>
                <p className="text-sm text-gray-600 font-medium">Entrepreneurs</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Lightbulb size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-xl">Our Mission</h3>
                  <p className="text-gray-600 text-lg">Democratize access to capital and mentorship for Indian startups. We believe every great idea deserves a platform.</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Heart size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-xl">Our Values</h3>
                  <p className="text-gray-600 text-lg">Transparency, integrity, and genuine support. We're committed to helping founders succeed at every stage.</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Globe size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-xl">Our Impact</h3>
                  <p className="text-gray-600 text-lg">Thousands of founder stories shared. 500+ startups pitched. $50M+ in funding raised. Growing every day.</p>
                </div>
              </div>
            </div>

            <button className="mt-10 px-10 py-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-bold rounded-2xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-lg">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
