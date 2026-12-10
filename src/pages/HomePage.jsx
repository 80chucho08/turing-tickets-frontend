import CtaSplit from '../components/CtaSplit/CtaSplit'
import Hero from '../components/Hero/Hero'
import Pricing from '../components/Pricing/Pricing'
import TicketsSection from '../components/TicketsSection/TicketsSection'

// Orden del wireframe B: hero · lista de tickets · CTA dividido · precios (el footer va en el Layout).
function HomePage() {
  return (
    <>
      <Hero />
      <TicketsSection />
      <CtaSplit />
      <Pricing />
    </>
  )
}

export default HomePage
