import CtaSplit from '../components/CtaSplit/CtaSplit'
import Hero from '../components/Hero/Hero'
import Pricing from '../components/Pricing/Pricing'
import SectionHeader from '../components/SectionHeader/SectionHeader'

// Orden del wireframe B: hero · lista de tickets · CTA dividido · precios (el footer va en el Layout).
function HomePage() {
  return (
    <>
      <Hero />

      {/* Placeholder: en F5 esta sección se llena desde la API con filtros y paginación. */}
      <section id="tickets" className="container" aria-labelledby="tickets-title" style={{ paddingTop: 'var(--space-16)' }}>
        <SectionHeader
          titleId="tickets-title"
          eyebrow="Tickets"
          title="Tus incidencias, en un solo lugar"
          description="Próximamente: la lista de tickets desde la API."
        />
      </section>

      <CtaSplit />
      <Pricing />
    </>
  )
}

export default HomePage
