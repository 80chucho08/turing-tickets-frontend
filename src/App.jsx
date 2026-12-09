import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

// Las demás rutas (login, registro, mis tickets, detalle) se agregan en sus pasos.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta "layout": todas las hijas se pintan dentro de su <Outlet /> */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
