import { useState } from 'react'

import { commentsApi } from '../../api/comments'
import { useApiQuery } from '../../hooks/useApiQuery'
import { useAuth } from '../../hooks/useAuth'
import { formatDate, formatRelative } from '../../utils/format'
import { validateComment } from '../../utils/validation'
import './CommentThread.css'

/** Comentarios de un ticket: lista cronológica + formulario. isClosed bloquea comentarios nuevos. */
function CommentThread({ ticketId, isClosed }) {
  const { user } = useAuth()
  const { data: comments, error, isLoading, reload } = useApiQuery(
    (signal) => commentsApi.list(ticketId, { signal }),
    `comments-${ticketId}`,
  )

  const [body, setBody] = useState('')
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationError = validateComment(body)
    setFormError(validationError)
    if (validationError) return

    setIsSubmitting(true)
    try {
      await commentsApi.create(ticketId, body.trim())
      setBody('')
      reload()
    } catch (err) {
      setFormError(err.fieldErrors?.body ?? err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="comment-thread" aria-labelledby="comments-title">
      <h2 id="comments-title" className="comment-thread__title">
        Seguimiento {comments && <span className="comment-thread__count">({comments.length})</span>}
      </h2>

      {error ? (
        <p className="form__alert" role="alert">
          {error.message}
        </p>
      ) : isLoading && !comments ? (
        <p className="comment-thread__empty">Cargando comentarios…</p>
      ) : comments?.length === 0 ? (
        <p className="comment-thread__empty">Aún no hay comentarios.</p>
      ) : (
        <ol className="comment-thread__list">
          {comments?.map((comment) => {
            const isMine = comment.author.id === user?.id
            return (
              <li key={comment.id} className={`comment-thread__item ${isMine ? 'comment-thread__item--mine' : ''}`}>
                <div className="comment-thread__header">
                  <span className="comment-thread__author">{isMine ? 'Tú' : comment.author.name}</span>
                  <time
                    className="comment-thread__date"
                    dateTime={comment.created_at}
                    title={formatDate(comment.created_at)}
                  >
                    {formatRelative(comment.created_at)}
                  </time>
                </div>
                <p className="comment-thread__body">{comment.body}</p>
              </li>
            )
          })}
        </ol>
      )}

      {isClosed ? (
        <p className="comment-thread__closed">El ticket está cerrado; ya no admite comentarios.</p>
      ) : (
        <form className="form comment-thread__form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="comment-body" className="form__label">
            Agregar comentario
          </label>
          <textarea
            id="comment-body"
            className={`form__input ${formError ? 'form__input--invalid' : ''}`}
            rows={3}
            maxLength={2000}
            placeholder="Escribe una actualización o pregunta…"
            value={body}
            onChange={(event) => {
              setBody(event.target.value)
              setFormError('')
            }}
            aria-invalid={Boolean(formError)}
            aria-describedby={formError ? 'comment-error' : undefined}
          />
          {formError && (
            <p id="comment-error" className="form__error">
              {formError}
            </p>
          )}
          <button type="submit" className="button button--secondary comment-thread__submit" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando…' : 'Comentar'}
          </button>
        </form>
      )}
    </section>
  )
}

export default CommentThread
