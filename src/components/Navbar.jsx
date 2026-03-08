import { useState } from 'react'
import { Menu, X } from '../icons'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Startups', href: '#startups' },
    { label: 'Investors', href: '#investors' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">KP</span>
            </div>
            <span className="font-bold text-2xl bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Karo Pitch</span>
          </div>

          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-600 hover:text-indigo-600 transition-all duration-300 text-sm font-semibold relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2.5 text-indigo-600 font-semibold hover:bg-indigo-50 rounded-xl transition-all duration-300 hover:scale-105">
              Sign In
            </button>
            <button className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1">
              Apply to Pitch
            </button>
          </div>

          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-6 space-y-3 animate-in fade-in slide-in-from-top-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl font-medium transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 pt-4">
              <button className="flex-1 px-4 py-3 text-indigo-600 font-semibold hover:bg-indigo-50 rounded-xl transition-all">
                Sign In
              </button>
              <button className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all">
                Apply
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
