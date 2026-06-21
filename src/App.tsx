import './index.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { StatsStrip } from './components/StatsStrip'
import { Pain } from './components/Pain'
import { Solution } from './components/Solution'
import { RuleCards } from './components/RuleCards'
import { HowItWorks } from './components/HowItWorks'
import { Security } from './components/Security'
import { Pricing } from './components/Pricing'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <Pain />
        <Solution />
        <RuleCards />
        <HowItWorks />
        <Security />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
