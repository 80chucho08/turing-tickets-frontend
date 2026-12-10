import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'

import { ticketsApi } from '../api/tickets'
import AdminPanel from '../components/AdminPanel/AdminPanel'
import { PriorityBadge, StatusBadge } from '../components/Badge/Badge'
import CommentThread from '../components/CommentThread/CommentThread'
import { useApiQuery } from '../hooks/useApiQuery'
import { useAuth } from '../hooks/useAuth'
import { formatDate } from '../utils/format'
import NotFoundPage from './NotFoundPage'
import './TicketDetailPage.css'

function TicketDetailPage() {
  const { ticketId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const [notice, setNotice] = useState(location.state?.created ? 'created' : '')
  const isValidId = /^\d+$/.test(ticketId)

  const { data, error, reload } = useApiQuery(
    (signal) => ticketsApi.get(ticketId, { signal }),
    `ticket-${ticketId}`,
    // keepPreviousData: al guardar cambios el ticket se recarga sin pantalla de "Cargando…".
    { enabled: isValidId, keepPreviousData: true },
  )
  // Con keepPreviousData podría quedar un ticket anterior en memoria: solo vale si es el de la URL.
  const ticket = data?.id === Number(ticketId) ? data : null

  const handleUpdated = (message) => {
    setNotice(message)
    reload()
  }

  const handleDeleted = () => navigate('/#tickets', { replace: true })

  if (!isValidId || error?.status === 404) return <NotFoundPage />

  if (error) {
    return (
      <section className="page container">
        <div className="page__status" role="alert">
          <p>{error.status === 403 ? 'No tienes acceso a este ticket.' : error.message}</p>
          <div className="page__status-actions">
            <Link to="/#tickets" className="button button--outline">
              Volver a mis tickets
            </Link>
            {error.status !== 403 && (
              <button type="button" className="button button--secondary" onClick={reload}>
                Reintentar
              </button>
            )}
          </div>
        </div>
      </section>
    )
  }

  if (!ticket) {
    return (
      <section className="page container">
        <p className="page__status" role="status">
          Cargando ticket…
        </p>
      </section>
    )
  }

  return (
    <article className="page ticket-detail container">
      <Link to="/#tickets" className="page__back">
        ← Volver a {isAdmin ? 'los tickets' : 'mis tickets'}
      </Link>

      {notice && (
        <p className="ticket-detail__notice" role="status">
          ✓ {notice === 'created' ? `Ticket #${ticket.id} creado. Te avisaremos por aquí cuando haya avances.` : notice}
        </p>
      )}

      <header className="ticket-detail__header">
        <p className="ticket-detail__id">Ticket #{ticket.id}</p>
        <h1 className="page__title">{ticket.title}</h1>
        <div className="ticket-detail__badges">
          <StatusBadge status={ticket.status} />
          <PriorityBadge priority={ticket.priority} />
        </div>
      </header>

      <div className="ticket-detail__layout">
        <div className="ticket-detail__main">
          <section className="page__card ticket-detail__description-card" aria-labelledby="description-title">
            <h2 id="description-title" className="ticket-detail__section-title">
              Descripción
            </h2>
            <p className="ticket-detail__description">{ticket.description}</p>
          </section>

          <CommentThread ticketId={ticket.id} isClosed={ticket.status === 'cerrado'} />
        </div>

        <aside className="page__card ticket-detail__aside" aria-label="Datos del ticket">
          <dl className="ticket-detail__meta">
            <div>
              <dt>Categoría</dt>
              <dd>{ticket.category.name}</dd>
            </div>
            <div>
              <dt>Levantado por</dt>
              <dd>{ticket.author.name}</dd>
            </div>
            <div>
              <dt>Asignado a</dt>
              <dd>{ticket.assignee?.name ?? 'Sin asignar'}</dd>
            </div>
            <div>
              <dt>Creado</dt>
              <dd>
                <time dateTime={ticket.created_at}>{formatDate(ticket.created_at)}</time>
              </dd>
            </div>
            <div>
              <dt>Última actualización</dt>
              <dd>
                <time dateTime={ticket.updated_at}>{formatDate(ticket.updated_at)}</time>
              </dd>
            </div>
          </dl>
          {isAdmin && (
            // key: al cambiar updated_at (después de guardar) el panel se reinicia con los datos nuevos.
            <AdminPanel key={ticket.updated_at} ticket={ticket} onUpdated={handleUpdated} onDeleted={handleDeleted} />
          )}
        </aside>
      </div>
    </article>
  )
}

export default TicketDetailPage
