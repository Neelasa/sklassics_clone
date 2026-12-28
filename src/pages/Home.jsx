import { Navbar } from '../components/Navbar'
import { HeroSection } from '../components/HeroSection'
import { CategoryGrid } from '../components/CategoryGrid'
import { WhySection } from '../components/WhySection'
import { CtaBanner } from '../components/CtaBanner'
import { Footer } from '../components/Footer'
import { FloatingActions } from '../components/FloatingActions'

export function Home() {
  return (
    <div className="page-shell">
      <title>Sklassics - Home</title>
      <meta name="description" content="Home page of Sklassics - Premium web designs, AI projects, and portfolio showcases." />
      <Navbar />
      <main>
        <HeroSection />
        <CategoryGrid />
        <WhySection />
        <CtaBanner />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}
