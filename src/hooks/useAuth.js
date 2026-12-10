import { useContext } from 'react'

import { AuthContext } from '../context/AuthContext'

/** Acceso a la sesión: { user, isAuthenticated, isAdmin, isLoading, login, register, logout } */
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === null) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return context
}
