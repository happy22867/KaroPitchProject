import { ArrowRight, Sparkles } from '../icons'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white py-24 md:py-40">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-400/40 rounded-full px-5 py-2.5 mb-8 backdrop-blur-sm hover:bg-indigo-500/30 transition-all duration-300">
            <Sparkles size={18} className="text-indigo-300" />
            <span className="text-sm font-semibold text-indigo-200">✨ Pitch Your Dream to India's Top Investors</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-indigo-300 via-pink-300 to-indigo-300 bg-clip-text text-transparent">
              Pitch Your Startup to India's Top Investors
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-indigo-100 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Karo Pitch is a platform where early-stage founders from across India—especially from Tier-2, Tier-3 cities and Bharat—can pitch their startups directly to investors. Skip the gatekeepers. Showcase your innovation. Secure funding faster.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
            <button className="group px-10 py-4 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold rounded-2xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-3 text-lg">
              Apply to Pitch <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-4 border-2 border-indigo-300 text-white font-bold rounded-2xl hover:bg-indigo-500/20 transition-all duration-300 backdrop-blur-sm text-lg">
              Explore Startups
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 md:gap-12 max-w-3xl mx-auto">
            <div className="group">
              <div className="text-4xl md:text-5xl font-black text-indigo-300 group-hover:text-pink-300 transition-colors">500+</div>
              <p className="text-sm md:text-base text-indigo-200 mt-2 font-medium">Startups Pitched</p>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-black text-pink-300 group-hover:text-indigo-300 transition-colors">$50M+</div>
              <p className="text-sm md:text-base text-indigo-200 mt-2 font-medium">Funds Raised</p>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-black text-indigo-300 group-hover:text-pink-300 transition-colors">200+</div>
              <p className="text-sm md:text-base text-indigo-200 mt-2 font-medium">Active Investors</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
