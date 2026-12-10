import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { ticketsApi } from '../api/tickets'
import FormField from '../components/FormField/FormField'
import { useCatalogs } from '../hooks/useCatalogs'
import { PRIORITY_LABELS } from '../utils/format'
import { validateTicket } from '../utils/validation'
import './NewTicketPage.css'

const INITIAL_FORM = { title: '', description: '', category_id: '', priority: 'media' }

function NewTicketPage() {
  const navigate = useNavigate()
  const { categories, priorities, isLoading: catalogsLoading, error: catalogsError } = useCatalogs()

  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validateTicket(form)
    setErrors(validationErrors)
    setFormError('')
    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)
    try {
      const ticket = await ticketsApi.create({
        title: form.title.trim(),
        description: form.description.trim(),
        category_id: Number(form.category_id),
        priority: form.priority,
      })
      // replace: al regresar desde el detalle no se vuelve a un formulario ya enviado.
      navigate(`/tickets/${ticket.id}`, { replace: true, state: { created: true } })
    } catch (error) {
      setErrors(error.fieldErrors ?? {})
      setFormError(error.message)
      setIsSubmitting(false)
    }
  }

  return (
    <section className="page new-ticket container">
      <Link to="/#tickets" className="page__back">
        ← Volver a mis tickets
      </Link>

      <div className="new-ticket__layout">
        <div className="page__card">
          <h1 className="page__title">Levantar ticket</h1>
          <p className="page__subtitle">Cuéntanos qué pasa; mientras más detalle, más rápido lo resolvemos.</p>

          <form className="form new-ticket__form" onSubmit={handleSubmit} noValidate>
            {(formError || catalogsError) && (
              <p className="form__alert" role="alert">
                {formError || 'No se pudieron cargar las categorías. Recarga la página.'}
              </p>
            )}

            <FormField
              id="title"
              label="Título"
              placeholder="Ej. No puedo conectarme a la VPN"
              maxLength={150}
              value={form.title}
              onChange={handleChange}
              error={errors.title}
            />

            <div className="new-ticket__row">
              <FormField
                as="select"
                id="category_id"
                label="Categoría"
                value={form.category_id}
                onChange={handleChange}
                error={errors.category_id}
                disabled={catalogsLoading}
              >
                <option value="">{catalogsLoading ? 'Cargando…' : 'Selecciona una categoría'}</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </FormField>

              <FormField
                as="select"
                id="priority"
                label="Prioridad"
                value={form.priority}
                onChange={handleChange}
                error={errors.priority}
              >
                {priorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {PRIORITY_LABELS[priority] ?? priority}
                  </option>
                ))}
              </FormField>
            </div>

            <FormField
              as="textarea"
              id="description"
              label="Descripción"
              placeholder="¿Qué pasa? ¿Desde cuándo? ¿Qué ya intentaste?"
              hint={`${form.description.trim().length}/5000 caracteres (mínimo 10).`}
              maxLength={5000}
              rows={6}
              value={form.description}
              onChange={handleChange}
              error={errors.description}
            />

            <div className="new-ticket__actions">
              <Link to="/#tickets" className="button button--outline">
                Cancelar
              </Link>
              <button type="submit" className="button button--primary" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando…' : 'Levantar ticket'}
              </button>
            </div>
          </form>
        </div>

        <aside className="new-ticket__tips" aria-label="Consejos">
          <h2 className="new-ticket__tips-title">Para resolverlo más rápido</h2>
          <ul className="new-ticket__tips-list">
            <li>Usa un título corto y específico.</li>
            <li>Incluye mensajes de error tal como aparecen.</li>
            <li>Indica si afecta a una persona o a todo un equipo.</li>
            <li>Usa prioridad crítica solo si el trabajo está detenido.</li>
          </ul>
        </aside>
      </div>
    </section>
  )
}

export default NewTicketPage
