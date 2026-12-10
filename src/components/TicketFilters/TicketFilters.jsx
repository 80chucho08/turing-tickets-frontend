import { PRIORITY_LABELS, STATUS_LABELS } from '../../utils/format'
import './TicketFilters.css'

/** Filtros controlados: el estado vive en TicketsSection; aquí solo se pinta y se avisa del cambio. */
function TicketFilters({ filters, onChange, onReset, categories, statuses, priorities }) {
  const hasFilters = Object.values(filters).some(Boolean)
  const handleChange = (event) => onChange(event.target.name, event.target.value)

  return (
    <div className="ticket-filters">
      <div className="ticket-filters__row">
        <label className="ticket-filters__search">
          <span className="visually-hidden">Buscar por título</span>
          <input
            type="search"
            name="search"
            className="form__input"
            placeholder="Buscar por título…"
            value={filters.search}
            onChange={handleChange}
          />
        </label>

        <label className="ticket-filters__select">
          <span className="visually-hidden">Estado</span>
          <select name="status" className="form__input" value={filters.status} onChange={handleChange}>
            <option value="">Todos los estados</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status] ?? status}
              </option>
            ))}
          </select>
        </label>

        <label className="ticket-filters__select">
          <span className="visually-hidden">Prioridad</span>
          <select name="priority" className="form__input" value={filters.priority} onChange={handleChange}>
            <option value="">Todas las prioridades</option>
            {priorities.map((priority) => (
              <option key={priority} value={priority}>
                {PRIORITY_LABELS[priority] ?? priority}
              </option>
            ))}
          </select>
        </label>

        {hasFilters && (
          <button type="button" className="button button--outline button--small" onClick={onReset}>
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Categorías como "chips": cambiar de categoría con un clic */}
      <div className="ticket-filters__chips" role="group" aria-label="Categoría">
        {[{ id: '', name: 'Todas' }, ...categories].map((category) => {
          const isActive = String(filters.category_id) === String(category.id)
          return (
            <button
              key={category.id || 'all'}
              type="button"
              className={`ticket-filters__chip ${isActive ? 'ticket-filters__chip--active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onChange('category_id', category.id)}
            >
              {category.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default TicketFilters
