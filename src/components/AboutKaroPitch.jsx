import { Target, Users, Zap } from '../icons'

export default function AboutKaroPitch() {
  const features = [
    {
      icon: Target,
      title: 'Direct Access',
      description: 'Connect directly with investors without intermediaries. Your pitch, your story, your success.'
    },
    {
      icon: Users,
      title: 'Curated Network',
      description: 'Access to India\'s most active angel investors and venture capitalists looking for the next big thing.'
    },
    {
      icon: Zap,
      title: 'Fast Track',
      description: 'From application to funding in weeks, not months. We accelerate the investment process.'
    }
  ]

  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            What is Karo Pitch?
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
            An initiative by KaroStartup to democratize startup funding in India. We believe every great idea deserves a chance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="group p-10 rounded-3xl border border-gray-200 hover:border-indigo-300 bg-white hover:bg-gradient-to-br hover:from-indigo-50 hover:to-pink-50 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
