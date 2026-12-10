import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuth } from '../../hooks/useAuth'

/**
 * Ruta "guardia": solo deja pasar con sesión (y con rol admin si adminOnly).
 * Uso en App.jsx: <Route element={<ProtectedRoute />}> ...rutas privadas... </Route>
 */
function ProtectedRoute({ adminOnly = false }) {
  const { isAuthenticated, isAdmin, isLoading } = useAuth()
  const location = useLocation()

  // Mientras validamos el token guardado no redirigimos (evita mandar al login por error).
  if (isLoading) {
    return (
      <p className="container" role="status" style={{ paddingBlock: 'var(--space-12)' }}>
        Cargando sesión…
      </p>
    )
  }

  if (!isAuthenticated) {
    // Guardamos a dónde quería ir para regresarlo después del login.
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  }

  if (adminOnly && !isAdmin) return <Navigate to="/" replace />

  return <Outlet />
}

export default ProtectedRoute
