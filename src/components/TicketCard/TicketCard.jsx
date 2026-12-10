import { Link } from 'react-router-dom'

import { formatDate, formatRelative } from '../../utils/format'
import { PriorityBadge, StatusBadge } from '../Badge/Badge'
import './TicketCard.css'

/**
 * Tarjeta de ticket. variant="large" (destacados) muestra la descripción;
 * variant="small" (recientes) es compacta. showAuthor: el admin ve quién lo levantó.
 */
function TicketCard({ ticket, variant = 'small', showAuthor = false }) {
  const isLarge = variant === 'large'

  return (
    <article className={`ticket-card ticket-card--${variant}`}>
      <div className="ticket-card__badges">
        <StatusBadge status={ticket.status} />
        <PriorityBadge priority={ticket.priority} />
      </div>

      <h3 className="ticket-card__title">
        {/* El enlace cubre toda la tarjeta (ver ::after en el CSS) */}
        <Link to={`/tickets/${ticket.id}`} className="ticket-card__link">
          {ticket.title}
        </Link>
      </h3>

      {isLarge && <p className="ticket-card__description">{ticket.description}</p>}

      <dl className="ticket-card__meta">
        <div className="ticket-card__meta-item">
          <dt className="visually-hidden">Categoría</dt>
          <dd className="ticket-card__category">{ticket.category.name}</dd>
        </div>
        {showAuthor && (
          <div className="ticket-card__meta-item">
            <dt className="visually-hidden">Levantado por</dt>
            <dd>{ticket.author.name}</dd>
          </div>
        )}
        {isLarge && (
          <div className="ticket-card__meta-item">
            <dt className="visually-hidden">Asignado a</dt>
            <dd>{ticket.assignee ? `Asignado a ${ticket.assignee.name}` : 'Sin asignar'}</dd>
          </div>
        )}
        <div className="ticket-card__meta-item">
          <dt className="visually-hidden">Creado</dt>
          <dd>
            <time dateTime={ticket.created_at} title={formatDate(ticket.created_at)}>
              {formatRelative(ticket.created_at)}
            </time>
          </dd>
        </div>
      </dl>
    </article>
  )
}

export default TicketCard
