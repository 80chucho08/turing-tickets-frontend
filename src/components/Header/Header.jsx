import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

import { useAuth } from '../../hooks/useAuth'
import './Header.css'

// Las anclas (#) usan Link: NavLink solo compara la ruta y las marcaría
// todas como activas en "/".
const NAV_LINKS = [
  { to: '/#tickets', label: 'Tickets' },
  { to: '/#planes', label: 'Planes' },
]

function Header() {
  const { user, isAuthenticated, isAdmin, isLoading, logout } = useAuth()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  const handleLogout = () => {
    logout()
    closeMenu()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <span className="header__logo-mark" aria-hidden="true">TT</span>
          Turing Tickets
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="visually-hidden">{isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
          <span className={`header__toggle-icon ${isMenuOpen ? 'header__toggle-icon--open' : ''}`} />
        </button>

        <nav id="main-nav" className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`} aria-label="Principal">
          <ul className="header__links">
            <li>
              <NavLink to="/" end className="header__link" onClick={closeMenu}>
                Inicio
              </NavLink>
            </li>
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="header__link" onClick={closeMenu}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mientras se valida la sesión no mostramos botones para evitar un "parpadeo". */}
          {!isLoading && (
            <div className="header__actions">
              {isAuthenticated ? (
                <>
                  <p className="header__user">
                    {user.name}
                    <span className="header__role">{isAdmin ? 'Admin' : 'Usuario'}</span>
                  </p>
                  <button type="button" className="header__button" onClick={handleLogout}>
                    Cerrar sesión
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="header__button" onClick={closeMenu}>
                    Iniciar sesión
                  </Link>
                  <Link to="/register" className="header__button header__button--primary" onClick={closeMenu}>
                    Crear cuenta
                  </Link>
                </>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
