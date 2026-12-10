import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Layout from './components/Layout/Layout'
import AuthProvider from './context/AuthProvider'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import RegisterPage from './pages/RegisterPage'

// Las rutas privadas (detalle y creación de tickets) se agregan en F6 dentro de <ProtectedRoute />.
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Ruta "layout": todas las hijas se pintan dentro de su <Outlet /> */}
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
