import { Link } from 'react-router-dom'

import './CtaSplit.css'

/** Bloque CTA dividido del wireframe B: una mitad para colaboradores y otra para el equipo de TI. */
function CtaSplit() {
  return (
    <section className="cta-split" aria-label="Comienza a usar Turing Tickets">
      <div className="cta-split__inner container">
        <article className="cta-split__panel cta-split__panel--light">
          <h2 className="cta-split__title">¿Tienes un problema con tu equipo?</h2>
          <p className="cta-split__text">
            Crea tu cuenta gratis, levanta tu ticket y recibe actualizaciones hasta que quede resuelto.
          </p>
          <Link to="/register" className="button button--primary">
            Crear cuenta
          </Link>
        </article>

        <article className="cta-split__panel cta-split__panel--dark">
          <h2 className="cta-split__title">¿Eres del equipo de TI?</h2>
          <p className="cta-split__text">
            Inicia sesión para priorizar, asignar y cerrar tickets desde un solo lugar.
          </p>
          <Link to="/login" className="button button--outline-light">
            Iniciar sesión
          </Link>
        </article>
      </div>
    </section>
  )
}

export default CtaSplit
