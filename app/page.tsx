import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AreaStrip from '@/components/AreaStrip'
import Problems from '@/components/Problems'
import Stats from '@/components/Stats'
import Services from '@/components/Services'
import Benefits from '@/components/Benefits'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import BeforeAfter from '@/components/BeforeAfter'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import WAFloat from '@/components/WAFloat'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AreaStrip />
        <Problems />
        <Stats />
        <Services />
        <Benefits />
        <Testimonials />
        <Pricing />
        <BeforeAfter />
        <CTA />
      </main>
      <Footer />
      <WAFloat />
    </>
  )
}
