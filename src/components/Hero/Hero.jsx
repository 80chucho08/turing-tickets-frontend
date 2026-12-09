import { Link } from 'react-router-dom'

import './Hero.css'

const HIGHLIGHTS = ['Seguimiento en tiempo real', 'Prioridades claras', 'Historial de cada incidencia']

// Tarjetas decorativas que ilustran el producto (no son datos reales).
const PREVIEW_TICKETS = [
  { title: 'La VPN se desconecta', status: 'En progreso', modifier: 'progress' },
  { title: 'Alta de cuenta nueva', status: 'Resuelto', modifier: 'resolved' },
  { title: 'Impresora atasca hojas', status: 'Abierto', modifier: 'open' },
]

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="hero__eyebrow">Mesa de ayuda TI</p>
          <h1 id="hero-title" className="hero__title">
            Soporte TI <span className="hero__title-accent">sin fricción</span>
          </h1>
          <p className="hero__description">
            Levanta un ticket en segundos, da seguimiento a cada incidencia y deja que tu equipo de TI resuelva
            lo importante primero.
          </p>

          <div className="hero__actions">
            <Link to="/register" className="button button--primary">
              Levantar ticket
            </Link>
            <Link to="/#planes" className="button button--outline-light">
              Ver planes
            </Link>
          </div>

          <ul className="hero__highlights">
            {HIGHLIGHTS.map((text) => (
              <li key={text} className="hero__highlight">
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__preview" aria-hidden="true">
          {PREVIEW_TICKETS.map((ticket) => (
            <div key={ticket.title} className="hero__preview-card">
              <span className="hero__preview-title">{ticket.title}</span>
              <span className={`hero__preview-status hero__preview-status--${ticket.modifier}`}>{ticket.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
