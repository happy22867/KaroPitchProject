import { Mail, Linkedin, Twitter, Instagram } from '../icons'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Product: [
      { label: 'For Founders', href: '#' },
      { label: 'For Investors', href: '#' },
      { label: 'Pitch Events', href: '#' },
      { label: 'Success Stories', href: '#' }
    ],
    Company: [
      { label: 'About Us', href: '#about' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' }
    ],
    Resources: [
      { label: 'FAQ', href: '#' },
      { label: 'Documentation', href: '#' },
      { label: 'Community', href: '#' },
      { label: 'Support', href: '#' }
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' }
    ]
  }

  const handleLinkClick = (e, href) => {
    if (href === '#') {
      e.preventDefault()
      return
    }
  }

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">KP</span>
              </div>
              <span className="font-bold text-xl text-white">Karo Pitch</span>
            </div>
            <p className="text-base text-gray-400 leading-relaxed mb-6">
              Connecting early-stage founders with investors across India.
            </p>
            <div className="flex gap-5">
              <a href="https://twitter.com/karo_startup" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-all duration-300 transform hover:scale-110">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com/company/karo-startup" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-all duration-300 transform hover:scale-110">
                <Linkedin size={20} />
              </a>
              <a href="https://instagram.com/karopitch" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-all duration-300 transform hover:scale-110">
                <Instagram size={20} />
              </a>
              <a href="mailto:business@karostartup.com" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-all duration-300 transform hover:scale-110">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-white mb-6 text-lg">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-base text-gray-400 hover:text-indigo-400 transition-colors duration-300 cursor-pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-base text-gray-400">
              © {currentYear} Karo Pitch by KaroStartup. All rights reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-base text-gray-400 hover:text-indigo-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-base text-gray-400 hover:text-indigo-400 transition-colors duration-300">
                Terms of Service
              </a>
              <a href="mailto:business@karostartup.com" className="text-base text-gray-400 hover:text-indigo-400 transition-colors duration-300">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
