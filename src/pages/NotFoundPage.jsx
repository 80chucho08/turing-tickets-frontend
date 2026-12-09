import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="container">
      <h1>Página no encontrada</h1>
      <p>
        La página que buscas no existe. <Link to="/">Volver al inicio</Link>
      </p>
    </main>
  )
}

export default NotFoundPage
