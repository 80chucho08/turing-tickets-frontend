import { Link } from 'react-router-dom'

import './Footer.css'

const COLUMNS = [
  {
    title: 'Producto',
    links: [
      { to: '/#tickets', label: 'Tickets' },
      { to: '/#planes', label: 'Planes' },
      { to: '/register', label: 'Crear cuenta' },
    ],
  },
  {
    title: 'Soporte',
    links: [
      { to: '/login', label: 'Iniciar sesión' },
      { to: '/#tickets', label: 'Levantar ticket' },
    ],
  },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <section className="footer__brand">
          <p className="footer__logo">Turing Tickets</p>
          <p className="footer__text">Soporte TI sin fricción: levanta, da seguimiento y resuelve incidencias.</p>
        </section>

        {COLUMNS.map((column) => (
          <nav key={column.title} className="footer__column" aria-label={column.title}>
            <h2 className="footer__title">{column.title}</h2>
            <ul className="footer__links">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <section className="footer__column">
          <h2 className="footer__title">Contacto</h2>
          <address className="footer__address">
            <a href="mailto:soporte@example.com" className="footer__link">soporte@example.com</a>
            <span>Lun a Vie · 9:00 a 18:00</span>
          </address>
        </section>
      </div>

      <div className="footer__bottom container">
        <small>© {year} Turing Tickets · Proyecto de evaluación técnica</small>
      </div>
    </footer>
  )
}

export default Footer
