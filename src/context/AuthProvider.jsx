import { useCallback, useEffect, useMemo, useState } from 'react'

import { authApi } from '../api/auth'
import { setUnauthorizedHandler } from '../api/client'
import { tokenStorage } from '../api/tokenStorage'
import { AuthContext } from './AuthContext'

/**
 * Guarda la sesión de la app. Solo el token vive en localStorage;
 * el usuario se vuelve a pedir a /auth/me al recargar, así siempre está actualizado.
 */
function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // Si hay token guardado, arrancamos "cargando" hasta validar la sesión con la API.
  const [isLoading, setIsLoading] = useState(() => Boolean(tokenStorage.get()))

  const logout = useCallback(() => {
    tokenStorage.clear()
    setUser(null)
  }, [])

  // Si la API rechaza el token en cualquier llamada, cerramos la sesión.
  useEffect(() => {
    setUnauthorizedHandler(logout)
    return () => setUnauthorizedHandler(null)
  }, [logout])

  // Restaura la sesión al cargar la página.
  useEffect(() => {
    if (!tokenStorage.get()) return

    authApi
      .me()
      .then(setUser)
      .catch(logout)
      .finally(() => setIsLoading(false))
  }, [logout])

  const login = useCallback(async (credentials) => {
    const { access_token: token, user: loggedUser } = await authApi.login(credentials)
    tokenStorage.set(token)
    setUser(loggedUser)
    return loggedUser
  }, [])

  // Registro + inicio de sesión automático.
  const register = useCallback(
    async (data) => {
      await authApi.register(data)
      return login({ email: data.email, password: data.password })
    },
    [login],
  )

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: user !== null,
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
