import { Award, DollarSign, Briefcase } from '../icons'

export default function InvestorsSection() {
  const investorTypes = [
    {
      icon: Award,
      title: 'Angel Investors',
      description: 'Successful entrepreneurs and high-net-worth individuals investing in early-stage startups.',
      count: '150+'
    },
    {
      icon: Briefcase,
      title: 'Venture Capitalists',
      description: 'Professional VC firms with dedicated funds for seed and Series A investments.',
      count: '35+'
    },
    {
      icon: DollarSign,
      title: 'Corporate Investors',
      description: 'Large corporations looking to invest in innovative startups in their ecosystem.',
      count: '15+'
    }
  ]

  return (
    <section id="investors" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Our Investor Network
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
            Connect with India's most active investors actively looking for the next unicorn
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {investorTypes.map((type, index) => {
            const Icon = type.icon
            return (
              <div key={index} className="group bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 border border-gray-200 hover:border-indigo-300 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Icon size={32} className="text-white" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-3">{type.title}</h4>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">{type.description}</p>
                <div className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">{type.count}</div>
              </div>
            )
          })}
        </div>

        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-12 md:p-16 text-white text-center shadow-2xl">
          <h3 className="text-3xl md:text-5xl font-black mb-6">Ready to Invest?</h3>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto font-light leading-relaxed">
            Join our network of investors and get access to pre-vetted startups with high growth potential.
          </p>
          <button className="px-10 py-4 bg-white text-indigo-600 font-bold rounded-2xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-lg">
            Become an Investor
          </button>
        </div>
      </div>
    </section>
  )
}
