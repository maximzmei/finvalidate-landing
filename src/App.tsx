import './index.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { StatsStrip } from './components/StatsStrip'
import { Pain } from './components/Pain'
import { Solution } from './components/Solution'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <Pain />
        <Solution />
      </main>
    </div>
  )
}
