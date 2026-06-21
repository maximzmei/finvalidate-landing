import './index.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  )
}
