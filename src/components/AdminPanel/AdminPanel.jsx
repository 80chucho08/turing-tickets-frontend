import { useState } from 'react'

import { ticketsApi } from '../../api/tickets'
import { usersApi } from '../../api/users'
import { useApiQuery } from '../../hooks/useApiQuery'
import { useAuth } from '../../hooks/useAuth'
import { useCatalogs } from '../../hooks/useCatalogs'
import { PRIORITY_LABELS, STATUS_LABELS } from '../../utils/format'
import ConfirmDialog from '../ConfirmDialog/ConfirmDialog'
import FormField from '../FormField/FormField'
import './AdminPanel.css'

/** Valores del formulario a partir del ticket ('' = sin asignar). */
function toForm(ticket) {
  return { status: ticket.status, priority: ticket.priority, assigned_to: ticket.assignee?.id ?? '' }
}

/** Solo los campos que cambiaron, en el formato que espera la API. */
function getChanges(form, ticket) {
  const initial = toForm(ticket)
  const changes = {}
  for (const field of Object.keys(form)) {
    if (String(form[field]) !== String(initial[field])) {
      changes[field] = field === 'assigned_to' ? (form[field] === '' ? null : Number(form[field])) : form[field]
    }
  }
  return changes
}

/**
 * Acciones del admin sobre un ticket. El padre lo monta con key={ticket.updated_at}
 * para que el formulario se reinicie con los datos nuevos después de guardar.
 */
function AdminPanel({ ticket, onUpdated, onDeleted }) {
  const { user } = useAuth()
  const { statuses, priorities } = useCatalogs()
  const { data: admins } = useApiQuery((signal) => usersApi.list({ role: 'admin' }, { signal }), 'admins')

  const [form, setForm] = useState(() => toForm(ticket))
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const changes = getChanges(form, ticket)
  const hasChanges = Object.keys(changes).length > 0
  const isAssignedToMe = ticket.assignee?.id === user.id

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  const save = async (data, message) => {
    setIsSaving(true)
    setError('')
    try {
      await ticketsApi.update(ticket.id, data)
      onUpdated(message)
    } catch (err) {
      setError(err.message)
      setIsSaving(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (hasChanges) save(changes, 'Cambios guardados.')
  }

  // Atajo: el admin toma el ticket y lo pasa a "en progreso".
  const handleTakeTicket = () => {
    const data = { assigned_to: user.id }
    if (ticket.status === 'abierto') data.status = 'en_progreso'
    save(data, 'Te asignaste el ticket.')
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      await ticketsApi.remove(ticket.id)
      onDeleted()
    } catch (err) {
      setError(err.message)
      setIsDeleting(false)
      setIsConfirmOpen(false)
    }
  }

  return (
    <section className="admin-panel" aria-labelledby="admin-panel-title">
      <h2 id="admin-panel-title" className="admin-panel__title">
        Gestión <span className="admin-panel__tag">Admin</span>
      </h2>

      {!isAssignedToMe && (
        <button
          type="button"
          className="button button--secondary button--small button--block"
          onClick={handleTakeTicket}
          disabled={isSaving}
        >
          Asignármelo
        </button>
      )}

      <form className="form admin-panel__form" onSubmit={handleSubmit}>
        {error && (
          <p className="form__alert" role="alert">
            {error}
          </p>
        )}

        <FormField as="select" id="status" label="Estado" value={form.status} onChange={handleChange}>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status] ?? status}
            </option>
          ))}
        </FormField>

        <FormField as="select" id="priority" label="Prioridad" value={form.priority} onChange={handleChange}>
          {priorities.map((priority) => (
            <option key={priority} value={priority}>
              {PRIORITY_LABELS[priority] ?? priority}
            </option>
          ))}
        </FormField>

        <FormField as="select" id="assigned_to" label="Asignado a" value={form.assigned_to} onChange={handleChange}>
          <option value="">Sin asignar</option>
          {admins?.map((admin) => (
            <option key={admin.id} value={admin.id}>
              {admin.name}
              {admin.id === user.id ? ' (tú)' : ''}
            </option>
          ))}
        </FormField>

        <button type="submit" className="button button--primary button--block" disabled={!hasChanges || isSaving}>
          {isSaving ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </form>

      <button
        type="button"
        className="admin-panel__delete"
        onClick={() => setIsConfirmOpen(true)}
        disabled={isSaving}
      >
        Eliminar ticket
      </button>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title={`¿Eliminar el ticket #${ticket.id}?`}
        message="Se eliminarán también sus comentarios. Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        isDanger
        isBusy={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </section>
  )
}

export default AdminPanel
