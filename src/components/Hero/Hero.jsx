import { Link } from 'react-router-dom'

import './Hero.css'

// Las 3 tarjetas turquesa del wireframe que "montan" el borde inferior del hero.
const FEATURES = [
  { title: 'Seguimiento en tiempo real', text: 'Consulta el estado de cada ticket sin perseguir a nadie.' },
  { title: 'Prioridades claras', text: 'Lo crítico se atiende primero, lo demás sigue su orden.' },
  { title: 'Historial completo', text: 'Comentarios y cambios de cada incidencia en un solo lugar.' },
]

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__band">
        <div className="hero__content container">
          <h1 id="hero-title" className="hero__title">
            Soporte TI <span className="hero__title-accent">sin fricción</span>
          </h1>
          <p className="hero__description">
            Levanta un ticket en segundos, da seguimiento a cada incidencia y deja que tu equipo de TI resuelva
            lo importante primero.
          </p>
          <Link to="/register" className="button button--primary hero__cta">
            Levantar ticket
          </Link>
        </div>
      </div>

      <ul className="hero__features container">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="hero__feature">
            <h2 className="hero__feature-title">{feature.title}</h2>
            <p className="hero__feature-text">{feature.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Hero
