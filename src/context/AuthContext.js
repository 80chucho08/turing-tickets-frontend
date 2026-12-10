import { createContext } from 'react'

// Se separa del Provider para que Vite pueda recargar los componentes en caliente (fast refresh).
export const AuthContext = createContext(null)
