import { ArrowRight, CheckCircle } from '../icons'

export default function CTASection() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              Ready to Pitch Your Startup?
            </h2>
            <p className="text-xl mb-10 text-indigo-100 leading-relaxed font-light">
              Join hundreds of founders who have successfully pitched to investors through Karo Pitch. Your next big break is just one application away.
            </p>

            <div className="space-y-5 mb-10">
              <div className="flex items-center gap-4 group">
                <CheckCircle size={24} className="group-hover:scale-110 transition-transform" />
                <span className="text-lg font-medium">Free to apply, no hidden fees</span>
              </div>
              <div className="flex items-center gap-4 group">
                <CheckCircle size={24} className="group-hover:scale-110 transition-transform" />
                <span className="text-lg font-medium">Get matched with relevant investors</span>
              </div>
              <div className="flex items-center gap-4 group">
                <CheckCircle size={24} className="group-hover:scale-110 transition-transform" />
                <span className="text-lg font-medium">Pitch to multiple investors in one event</span>
              </div>
              <div className="flex items-center gap-4 group">
                <CheckCircle size={24} className="group-hover:scale-110 transition-transform" />
                <span className="text-lg font-medium">Dedicated support throughout the process</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <button className="group px-10 py-4 bg-white text-indigo-600 font-bold rounded-2xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-3 text-lg">
                Apply Now <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-4 border-2 border-white text-white font-bold rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 text-lg">
                Partner With Us
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300">
            <h3 className="text-3xl font-black mb-6">For Investors</h3>
            <p className="text-lg text-indigo-100 mb-8 leading-relaxed font-light">
              Access a curated pipeline of high-potential startups across diverse sectors. Invest in the future of Indian entrepreneurship.
            </p>

            <div className="space-y-5 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-7 h-7 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm font-bold">✓</span>
                </div>
                <span className="text-lg font-medium">Pre-vetted startup opportunities across sectors</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-7 h-7 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm font-bold">✓</span>
                </div>
                <span className="text-lg font-medium">Exclusive pitch events and networking sessions</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-7 h-7 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm font-bold">✓</span>
                </div>
                <span className="text-lg font-medium">Deal support and due diligence assistance</span>
              </div>
            </div>

            <button className="w-full px-8 py-4 border-2 border-white text-white font-bold rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 text-lg">
              Join as Investor
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
