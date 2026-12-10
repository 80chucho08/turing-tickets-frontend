import { Link } from 'react-router-dom'

import SectionHeader from '../SectionHeader/SectionHeader'
import './CtaSplit.css'

// Datos fijos del producto (los catálogos tienen 4 prioridades y 4 estados), no métricas inventadas.
const FACTS = [
  { value: '4', label: 'niveles de prioridad, de baja a crítica' },
  { value: '4', label: 'estados para seguir cada ticket hasta cerrarlo' },
]

/** Franja del wireframe: 2 bloques turquesa con CTA + 2 bloques navy rayados con datos del producto. */
function CtaSplit() {
  return (
    <section className="cta-split" aria-labelledby="cta-title">
      <div className="container">
        <SectionHeader titleId="cta-title" eyebrow="Empieza hoy" title="Un lugar para cada lado del soporte" />

        <ul className="cta-split__grid">
          <li className="cta-split__tile cta-split__tile--solid">
            <h3 className="cta-split__title">¿Tienes un problema con tu equipo?</h3>
            <p className="cta-split__text">Crea tu cuenta gratis y levanta tu ticket.</p>
            <Link to="/register" className="button button--secondary button--small">
              Crear cuenta
            </Link>
          </li>

          <li className="cta-split__tile cta-split__tile--solid">
            <h3 className="cta-split__title">¿Eres del equipo de TI?</h3>
            <p className="cta-split__text">Prioriza, asigna y cierra tickets desde un solo lugar.</p>
            <Link to="/login" className="button button--secondary button--small">
              Iniciar sesión
            </Link>
          </li>

          {FACTS.map((fact) => (
            <li key={fact.label} className="cta-split__tile cta-split__tile--striped">
              <p className="cta-split__value">{fact.value}</p>
              <p className="cta-split__text">{fact.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CtaSplit
