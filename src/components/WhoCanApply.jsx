import { CheckCircle } from '../icons'

export default function WhoCanApply() {
  const categories = [
    {
      title: 'D2C Brands',
      description: 'Direct-to-consumer brands disrupting traditional retail with innovative products and digital-first strategies.'
    },
    {
      title: 'Consumer Startups',
      description: 'Consumer-focused businesses solving everyday problems with unique value propositions and scalable models.'
    },
    {
      title: 'MSMEs',
      description: 'Micro, Small & Medium Enterprises looking to scale operations and reach new markets with technology.'
    },
    {
      title: 'SaaS Startups',
      description: 'Software-as-a-Service companies building enterprise or consumer solutions with recurring revenue models.'
    },
    {
      title: 'Manufacturing Businesses',
      description: 'Manufacturing startups leveraging technology and innovation to improve production and efficiency.'
    },
    {
      title: 'Bharat-Focused Startups',
      description: 'Startups solving problems specific to Tier 2 and Tier 3 cities and rural India with localized solutions.'
    }
  ]

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Who Can Apply?
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
            We support startups across diverse sectors and stages. If you're building something innovative, we want to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="group bg-white rounded-3xl p-8 border border-gray-200 hover:border-indigo-300 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex items-start gap-4 mb-4">
                <CheckCircle size={28} className="text-indigo-600 flex-shrink-0 mt-1 group-hover:text-pink-600 transition-colors" />
                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{category.title}</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">{category.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-3xl p-10 border border-indigo-200/50 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Funding Stages We Support</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8 border-l-4 border-indigo-600 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Pre-seed Stage</h4>
              <p className="text-gray-600 text-base">Just an idea? Perfect. We support founders at every stage with mentorship and connections.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border-l-4 border-pink-600 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Seed Stage</h4>
              <p className="text-gray-600 text-base">MVP ready? Let's connect you with seed investors and accelerators looking for early-stage opportunities.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border-l-4 border-indigo-600 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Series A Ready</h4>
              <p className="text-gray-600 text-base">Proven traction? Time to scale with Series A funding from leading venture capital firms.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
