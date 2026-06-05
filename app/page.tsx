'use client'

import Navbar from '@/components/layout/Navbar'
import ScrollProgress from '@/components/ui/ScrollProgress'
import Hero from '@/components/sections/Hero'
import Ticker from '@/components/sections/Ticker'
import TrustStrip from '@/components/sections/TrustStrip'
import WhatYouGet from '@/components/sections/WhatYouGet'
import SystemScreenshots from '@/components/sections/SystemScreenshots'
import WhyClinicsFailSection from '@/components/sections/WhyClinicsFailSection'
import TheSystem from '@/components/sections/TheSystem'
import AISection from '@/components/sections/AISection'
import Guarantee from '@/components/sections/Guarantee'
import Testimonials from '@/components/sections/Testimonials'
import AfterHandoff from '@/components/sections/AfterHandoff'
import Pricing from '@/components/sections/Pricing'
import WhoIsThisFor from '@/components/sections/WhoIsThisFor'
import FAQ from '@/components/sections/FAQ'
import FinalCTA from '@/components/sections/FinalCTA'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <TrustStrip />
        <WhatYouGet />
        <SystemScreenshots />
        <WhyClinicsFailSection />
        <TheSystem />
        <AISection />
        <Guarantee />
        <Testimonials />
        <AfterHandoff />
        <Pricing />
        <WhoIsThisFor />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
