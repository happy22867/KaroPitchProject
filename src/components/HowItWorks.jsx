import { FileText, Users, Presentation, TrendingUp } from '../icons'

export default function HowItWorks() {
  const steps = [
    {
      icon: FileText,
      number: '01',
      title: 'Apply with Your Pitch Deck',
      description: 'Submit your startup details, business model, market opportunity, and funding requirements. Upload your pitch deck and tell us your story.'
    },
    {
      icon: Users,
      number: '02',
      title: 'Get Shortlisted by KaroStartup',
      description: 'Our team reviews your application and evaluates your startup\'s potential. We shortlist promising founders for our exclusive pitch events.'
    },
    {
      icon: Presentation,
      number: '03',
      title: 'Pitch Live to Investors',
      description: 'Present your startup to India\'s top investors in our curated pitch events. Get direct feedback and make meaningful connections.'
    },
    {
      icon: TrendingUp,
      number: '04',
      title: 'Raise Funding and Scale',
      description: 'Connect with interested investors, negotiate terms, and close your funding round. We support you through the entire investment process.'
    }
  ]

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            How It Works
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
            A simple, transparent process to get your startup in front of investors
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative group">
                <div className="bg-gradient-to-br from-white to-gray-50 p-10 rounded-3xl border border-gray-200 hover:border-indigo-300 h-full shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Icon size={28} className="text-white" />
                    </div>
                    <span className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">{step.number}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-1 bg-gradient-to-r from-indigo-600 to-pink-600 group-hover:w-8 transition-all duration-300"></div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
