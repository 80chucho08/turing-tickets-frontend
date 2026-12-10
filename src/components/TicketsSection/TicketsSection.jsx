import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import { ticketsApi } from '../../api/tickets'
import { useApiQuery } from '../../hooks/useApiQuery'
import { useAuth } from '../../hooks/useAuth'
import { useCatalogs } from '../../hooks/useCatalogs'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'
import Pagination from '../Pagination/Pagination'
import SectionHeader from '../SectionHeader/SectionHeader'
import TicketCard from '../TicketCard/TicketCard'
import TicketFilters from '../TicketFilters/TicketFilters'
import './TicketsSection.css'

// Wireframe B: 3 tarjetas grandes + 4 chicas por página.
const LARGE_COUNT = 3
const PAGE_SIZE = 7
const EMPTY_FILTERS = { search: '', category_id: '', status: '', priority: '' }

function TicketsSection() {
  const { user, isAuthenticated, isAdmin, isLoading: isAuthLoading } = useAuth()
  const { categories, statuses, priorities } = useCatalogs()
  const sectionRef = useRef(null)

  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [page, setPage] = useState(1)
  const search = useDebouncedValue(filters.search.trim())

  const params = { ...filters, search, page, limit: PAGE_SIZE }
  const { data, error, isLoading, reload } = useApiQuery(
    (signal) => ticketsApi.list(params, { signal }),
    // El id del usuario va en la key: si cambia la sesión sin recargar, no se reutilizan datos de otra cuenta.
    JSON.stringify({ ...params, userId: user?.id }),
    { enabled: isAuthenticated, keepPreviousData: true },
  )

  // Cualquier filtro nuevo regresa a la página 1.
  const handleFilterChange = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }))
    setPage(1)
  }

  const handleReset = () => {
    setFilters(EMPTY_FILTERS)
    setPage(1)
  }

  const handlePageChange = (newPage) => {
    setPage(newPage)
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const tickets = data?.items ?? []
  const largeTickets = tickets.slice(0, LARGE_COUNT)
  const smallTickets = tickets.slice(LARGE_COUNT)

  return (
    <section id="tickets" ref={sectionRef} className="tickets-section" aria-labelledby="tickets-title">
      <div className="container">
        <SectionHeader
          titleId="tickets-title"
          eyebrow="Tickets"
          title={isAdmin ? 'Todos los tickets' : 'Tus incidencias, en un solo lugar'}
          description={
            isAdmin
              ? 'Prioriza, asigna y da seguimiento a las incidencias de toda la organización.'
              : 'Consulta el estado de tus tickets y levanta uno nuevo cuando lo necesites.'
          }
        />

        {isAuthLoading ? null : !isAuthenticated ? (
          <div className="tickets-section__locked">
            <p>Inicia sesión para ver y dar seguimiento a tus tickets.</p>
            <div className="tickets-section__locked-actions">
              <Link to="/login" className="button button--secondary">
                Iniciar sesión
              </Link>
              <Link to="/register" className="button button--outline">
                Crear cuenta
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="tickets-section__toolbar">
              <p className="tickets-section__count" aria-live="polite">
                {data ? `${data.total} ticket${data.total === 1 ? '' : 's'}` : 'Cargando…'}
              </p>
              <Link to="/tickets/new" className="button button--primary">
                + Levantar ticket
              </Link>
            </div>

            <TicketFilters
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleReset}
              categories={categories}
              statuses={statuses}
              priorities={priorities}
            />

            {error ? (
              <div className="tickets-section__message" role="alert">
                <p>{error.message}</p>
                <button type="button" className="button button--outline button--small" onClick={reload}>
                  Reintentar
                </button>
              </div>
            ) : !data ? (
              <ul className="tickets-section__grid tickets-section__grid--large" aria-hidden="true">
                {Array.from({ length: LARGE_COUNT }, (_, index) => (
                  <li key={index} className="tickets-section__skeleton" />
                ))}
              </ul>
            ) : tickets.length === 0 ? (
              <div className="tickets-section__message">
                <p>No hay tickets con estos filtros.</p>
              </div>
            ) : (
              // aria-busy + opacidad: se ve que está cargando sin quitar la página anterior.
              <div className={`tickets-section__results ${isLoading ? 'tickets-section__results--loading' : ''}`} aria-busy={isLoading}>
                <ul className="tickets-section__grid tickets-section__grid--large">
                  {largeTickets.map((ticket) => (
                    <li key={ticket.id}>
                      <TicketCard ticket={ticket} variant="large" showAuthor={isAdmin} />
                    </li>
                  ))}
                </ul>

                {smallTickets.length > 0 && (
                  <ul className="tickets-section__grid tickets-section__grid--small">
                    {smallTickets.map((ticket) => (
                      <li key={ticket.id}>
                        <TicketCard ticket={ticket} variant="small" showAuthor={isAdmin} />
                      </li>
                    ))}
                  </ul>
                )}

                <Pagination page={data.page} pages={data.pages} onPageChange={handlePageChange} />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default TicketsSection
