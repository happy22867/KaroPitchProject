import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutKaroPitch from './components/AboutKaroPitch'
import HowItWorks from './components/HowItWorks'
import WhoCanApply from './components/WhoCanApply'
import InvestorsSection from './components/InvestorsSection'
import FeaturedStartups from './components/FeaturedStartups'
import AboutKaroStartup from './components/AboutKaroStartup'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutKaroPitch />
      <HowItWorks />
      <WhoCanApply />
      <InvestorsSection />
      <FeaturedStartups />
      <AboutKaroStartup />
      <CTASection />
      <Footer />
    </div>
  )
}

export default App
