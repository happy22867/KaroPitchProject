import { ExternalLink, TrendingUp } from '../icons'

const StartupIllustrations = {
  ByteFlow: () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <linearGradient id="byteFlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#1e40af', stopOpacity: 1 }} />
        </linearGradient>
        <filter id="glow1">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <rect width="200" height="200" fill="url(#byteFlowGrad)" />
      {/* Animated neural network */}
      <circle cx="60" cy="60" r="12" fill="#fff" opacity="0.9" filter="url(#glow1)" />
      <circle cx="140" cy="60" r="12" fill="#fff" opacity="0.7" />
      <circle cx="100" cy="140" r="12" fill="#fff" opacity="0.9" />
      <circle cx="100" cy="100" r="16" fill="#fff" opacity="0.8" />
      {/* Connections */}
      <line x1="60" y1="60" x2="100" y2="100" stroke="#fff" strokeWidth="2" opacity="0.6" />
      <line x1="140" y1="60" x2="100" y2="100" stroke="#fff" strokeWidth="2" opacity="0.6" />
      <line x1="100" y1="100" x2="100" y2="140" stroke="#fff" strokeWidth="2" opacity="0.6" />
      {/* AI symbol */}
      <text x="100" y="110" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="bold" opacity="0.7">⚡</text>
    </svg>
  ),
  EcoCart: () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <linearGradient id="ecoCartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#047857', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#ecoCartGrad)" />
      {/* Shopping cart */}
      <path d="M 50 70 L 65 50 L 135 50 L 150 70 Z" fill="#fff" opacity="0.9" />
      <rect x="50" y="70" width="100" height="60" fill="#fff" opacity="0.7" rx="8" />
      {/* Leaf decoration */}
      <ellipse cx="130" cy="45" rx="12" ry="18" fill="#10b981" transform="rotate(-30 130 45)" />
      <path d="M 130 35 Q 135 40 130 50" stroke="#fff" strokeWidth="1.5" fill="none" opacity="0.8" />
      {/* Wheels */}
      <circle cx="70" cy="135" r="6" fill="#fff" opacity="0.6" />
      <circle cx="130" cy="135" r="6" fill="#fff" opacity="0.6" />
    </svg>
  ),
  MoneyMate: () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <linearGradient id="moneyMateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#a855f7', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#7e22ce', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#moneyMateGrad)" />
      {/* Coins */}
      <circle cx="55" cy="95" r="18" fill="#fff" opacity="0.85" />
      <text x="55" y="105" textAnchor="middle" fill="#a855f7" fontSize="22" fontWeight="bold">₹</text>
      <circle cx="145" cy="95" r="18" fill="#fff" opacity="0.65" />
      <text x="145" y="105" textAnchor="middle" fill="#a855f7" fontSize="22" fontWeight="bold">₹</text>
      {/* Growth chart */}
      <polyline points="70,130 85,110 100,120 115,90 130,100" stroke="#fff" strokeWidth="3" fill="none" opacity="0.85" strokeLinecap="round" />
      {/* Chart points */}
      <circle cx="70" cy="130" r="3" fill="#fff" opacity="0.8" />
      <circle cx="130" cy="100" r="3" fill="#fff" opacity="0.8" />
    </svg>
  ),
  DocConnect: () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <linearGradient id="docConnectGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#ef4444', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#991b1b', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#docConnectGrad)" />
      {/* Medical cross */}
      <rect x="85" y="50" width="30" height="100" fill="#fff" opacity="0.9" rx="4" />
      <rect x="50" y="85" width="100" height="30" fill="#fff" opacity="0.9" rx="4" />
      {/* Connection nodes */}
      <circle cx="35" cy="35" r="10" fill="#fff" opacity="0.6" />
      <circle cx="165" cy="165" r="10" fill="#fff" opacity="0.6" />
      {/* Connection line */}
      <line x1="45" y1="45" x2="155" y2="155" stroke="#fff" strokeWidth="2" opacity="0.4" strokeDasharray="5,5" />
      {/* Pulse indicator */}
      <circle cx="100" cy="100" r="20" fill="none" stroke="#fff" strokeWidth="2" opacity="0.5" />
    </svg>
  ),
  LearnHub: () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <linearGradient id="learnHubGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#eab308', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#ca8a04', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#learnHubGrad)" />
      {/* Graduation cap */}
      <path d="M 50 90 L 100 60 L 150 90 L 150 140 Q 100 160 50 140 Z" fill="#fff" opacity="0.85" />
      <line x1="100" y1="60" x2="100" y2="140" stroke="#eab308" strokeWidth="2" opacity="0.6" />
      {/* Light bulb - idea */}
      <circle cx="100" cy="100" r="14" fill="#fff" opacity="0.7" />
      <rect x="94" y="115" width="12" height="18" fill="#fff" opacity="0.7" rx="2" />
      <line x1="97" y1="133" x2="103" y2="133" stroke="#fff" strokeWidth="2" opacity="0.6" />
      {/* Stars for learning */}
      <text x="60" y="70" fontSize="16" opacity="0.6">✨</text>
      <text x="140" y="75" fontSize="16" opacity="0.6">✨</text>
    </svg>
  ),
  SupplyChainPro: () => (
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <defs>
        <linearGradient id="supplyChainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#f97316', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#c2410c', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#supplyChainGrad)" />
      {/* Supply chain boxes */}
      <rect x="25" y="80" width="35" height="35" fill="#fff" opacity="0.85" rx="4" />
      <rect x="82.5" y="80" width="35" height="35" fill="#fff" opacity="0.65" rx="4" />
      <rect x="140" y="80" width="35" height="35" fill="#fff" opacity="0.85" rx="4" />
      {/* Connection arrows */}
      <line x1="60" y1="97.5" x2="82.5" y2="97.5" stroke="#fff" strokeWidth="2.5" opacity="0.8" />
      <polygon points="82.5,97.5 75,93 75,102" fill="#fff" opacity="0.8" />
      <line x1="117.5" y1="97.5" x2="140" y2="97.5" stroke="#fff" strokeWidth="2.5" opacity="0.8" />
      <polygon points="140,97.5 132.5,93 132.5,102" fill="#fff" opacity="0.8" />
      {/* Package icon in middle box */}
      <rect x="90" y="88" width="20" height="20" fill="#f97316" opacity="0.6" rx="2" />
    </svg>
  )
}

export default function FeaturedStartups() {
  const startups = [
    {
      name: 'ByteFlow',
      tagline: 'AI-powered workflow automation for enterprises',
      category: 'AI/ML',
      stage: 'Series A',
      fundingRaised: '$2.5M',
      description: 'Automating complex business processes with intelligent AI solutions. Helping enterprises reduce operational costs by 40%.',
      illustration: StartupIllustrations.ByteFlow
    },
    {
      name: 'EcoCart',
      tagline: 'Sustainable D2C e-commerce platform',
      category: 'D2C',
      stage: 'Seed',
      fundingRaised: '$500K',
      description: 'Making sustainable shopping accessible to everyone. Connecting eco-conscious consumers with sustainable brands.',
      illustration: StartupIllustrations.EcoCart
    },
    {
      name: 'MoneyMate',
      tagline: 'Personal finance management for Indians',
      category: 'FinTech',
      stage: 'Series A',
      fundingRaised: '$3.2M',
      description: 'Smart financial planning tailored for Indian households. Helping users save, invest, and grow wealth intelligently.',
      illustration: StartupIllustrations.MoneyMate
    },
    {
      name: 'DocConnect',
      tagline: 'Telemedicine platform for rural India',
      category: 'HealthTech',
      stage: 'Seed',
      fundingRaised: '$800K',
      description: 'Connecting patients in Tier 2 and Tier 3 cities with qualified doctors. Making healthcare accessible to all.',
      illustration: StartupIllustrations.DocConnect
    },
    {
      name: 'LearnHub',
      tagline: 'Personalized learning platform for students',
      category: 'EdTech',
      stage: 'Pre-seed',
      fundingRaised: '$200K',
      description: 'Adaptive learning technology that personalizes education for every student. Improving learning outcomes by 35%.',
      illustration: StartupIllustrations.LearnHub
    },
    {
      name: 'SupplyChain Pro',
      tagline: 'Real-time supply chain visibility platform',
      category: 'B2B SaaS',
      stage: 'Series A',
      fundingRaised: '$2.8M',
      description: 'End-to-end supply chain visibility for manufacturers. Reducing logistics costs and improving delivery times.',
      illustration: StartupIllustrations.SupplyChainPro
    }
  ]

  return (
    <section id="startups" className="py-24 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Featured Startups
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
            Meet innovative startups that have pitched on Karo Pitch and secured funding from top investors
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {startups.map((startup, index) => {
            const Illustration = startup.illustration
            return (
              <div key={index} className="group bg-white rounded-3xl border border-gray-200 overflow-hidden hover:border-indigo-300 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Enhanced illustration header */}
                <div className="h-48 relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                  <div className="w-full h-full flex items-center justify-center">
                    <Illustration />
                  </div>
                  {/* Overlay effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{startup.name}</h3>
                      <p className="text-sm text-gray-600 mt-1.5 font-medium">{startup.tagline}</p>
                    </div>
                    <div className="ml-3 flex-shrink-0 w-8 h-8 bg-gradient-to-br from-indigo-100 to-pink-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <TrendingUp size={18} className="text-indigo-600" />
                    </div>
                  </div>

                  <p className="text-gray-600 text-base leading-relaxed mb-6">{startup.description}</p>

                  <div className="flex flex-wrap gap-2.5 mb-6">
                    <span className="px-3.5 py-1.5 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full hover:bg-indigo-200 transition-colors">
                      {startup.category}
                    </span>
                    <span className="px-3.5 py-1.5 bg-pink-100 text-pink-700 text-xs font-bold rounded-full hover:bg-pink-200 transition-colors">
                      {startup.stage}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <div>
                      <p className="text-xs text-gray-500 font-medium mb-1">Funding Raised</p>
                      <span className="text-lg font-bold text-gray-900">
                        {startup.fundingRaised}
                      </span>
                    </div>
                    <button className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700 transition-all duration-300 flex items-center justify-center group/btn">
                      <ExternalLink size={20} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-16">
          <button className="px-10 py-4 border-2 border-indigo-600 text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-all duration-300 transform hover:scale-105 text-lg">
            View All Startups
          </button>
        </div>
      </div>
    </section>
  )
}
