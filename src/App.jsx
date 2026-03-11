import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Promo from './components/Promo'
import Reviews from './components/Reviews'
import Location from './components/Location'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100dvh' }}>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Promo />
      <Reviews />
      <Location />
      <FAQ />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
