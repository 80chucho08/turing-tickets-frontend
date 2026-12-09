import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="container">
      <h1>Página no encontrada</h1>
      <p>
        La página que buscas no existe. <Link to="/">Volver al inicio</Link>
      </p>
    </section>
  )
}

export default NotFoundPage
