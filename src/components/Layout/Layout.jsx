import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import Footer from '../Footer/Footer'
import Header from '../Header/Header'
import './Layout.css'

/** Al navegar: baja a la sección del #ancla si existe; si no, sube al inicio de la página. */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Esperamos un frame para que la página destino ya esté renderizada.
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])
}

/** Estructura común de todas las páginas: header, contenido de la ruta y footer. */
function Layout() {
  useScrollOnNavigate()

  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
