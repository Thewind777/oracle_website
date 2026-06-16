import { Navbar } from '@/components/Navbar'
import { StickyWhatsApp } from '@/components/StickyWhatsApp'
import { Footer } from '@/components/Footer'
import { TrustBar } from '@/components/TrustBar'
import { Hero } from '@/sections/Hero'
import { Services } from '@/sections/Services'
import { HowItWorks } from '@/sections/HowItWorks'
import { CampaignCalculator } from '@/sections/CampaignCalculator'
import { CampaignRequest } from '@/sections/CampaignRequest'
import { Pricing } from '@/sections/Pricing'
import { WhyUranus } from '@/sections/WhyUranus'
import { Results } from '@/sections/Results'
import { FAQ } from '@/sections/FAQ'
import { FinalCTA } from '@/sections/FinalCTA'

function App() {
  return (
    <div className="min-h-screen bg-uranus-light" dir="rtl">
      <Navbar />
      <StickyWhatsApp />

      <main>
        <Hero />
        <TrustBar />
        <Services />
        <HowItWorks />
        <CampaignCalculator />
        <Pricing />
        <WhyUranus />
        <Results />
        <CampaignRequest />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}

export default App
