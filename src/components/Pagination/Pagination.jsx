import './Pagination.css'

/** Números a mostrar: siempre la primera, la última y las vecinas de la actual. 1 … 4 5 6 … 10 */
function getPageItems(current, total) {
  const pages = new Set([1, total, current - 1, current, current + 1])
  const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b)

  const items = []
  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) items.push(`gap-${page}`)
    items.push(page)
  })
  return items
}

function Pagination({ page, pages, onPageChange }) {
  if (pages <= 1) return null

  return (
    <nav className="pagination" aria-label="Paginación">
      <button
        type="button"
        className="pagination__button"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        ‹ <span className="pagination__label">Anterior</span>
      </button>

      <ul className="pagination__pages">
        {getPageItems(page, pages).map((item) =>
          typeof item === 'string' ? (
            <li key={item} className="pagination__gap" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                className={`pagination__button ${item === page ? 'pagination__button--active' : ''}`}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`Página ${item}`}
                onClick={() => onPageChange(item)}
              >
                {item}
              </button>
            </li>
          ),
        )}
      </ul>

      <button
        type="button"
        className="pagination__button"
        disabled={page === pages}
        onClick={() => onPageChange(page + 1)}
      >
        <span className="pagination__label">Siguiente</span> ›
      </button>
    </nav>
  )
}

export default Pagination
