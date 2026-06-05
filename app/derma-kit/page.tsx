import ScrollProgress from '@/components/derma-kit/ui/ScrollProgress'
import Navbar from '@/components/derma-kit/layout/Navbar'
import StickyBuyBar from '@/components/derma-kit/layout/StickyBuyBar'
import Footer from '@/components/derma-kit/layout/Footer'

import Hero from '@/components/derma-kit/sections/Hero'
import Ticker from '@/components/derma-kit/sections/Ticker'
import TrustStrip from '@/components/derma-kit/sections/TrustStrip'
import Problem from '@/components/derma-kit/sections/Problem'
import Comparison from '@/components/derma-kit/sections/Comparison'
import Proof from '@/components/derma-kit/sections/Proof'
import WhatsInside from '@/components/derma-kit/sections/WhatsInside'
import FunnelSteps from '@/components/derma-kit/sections/FunnelSteps'
import SavingsCalculator from '@/components/derma-kit/sections/SavingsCalculator'
import Guarantee from '@/components/derma-kit/sections/Guarantee'
import Testimonials from '@/components/derma-kit/sections/Testimonials'
import Pricing from '@/components/derma-kit/sections/Pricing'
import FAQ from '@/components/derma-kit/sections/FAQ'
import FinalCTA from '@/components/derma-kit/sections/FinalCTA'

export default function DermaKitPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <Ticker />
        <TrustStrip />
        <Problem />
        <Comparison />
        <Proof />
        <WhatsInside />
        <FunnelSteps />
        <SavingsCalculator />
        <Guarantee />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <StickyBuyBar />
    </>
  )
}
