import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import WhoWeAre from './components/WhoWeAre'
import ServicesWeb from './components/ServicesWeb'
import ServicesAutomation from './components/ServicesAutomation'
import ServicesEnterpriseIT from './components/ServicesEnterpriseIT'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <WhoWeAre />
      <ServicesWeb />
      <ServicesAutomation />
      <ServicesEnterpriseIT />
      <Process />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  )
}
