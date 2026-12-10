/**
 * Campo de formulario accesible: une label, input y mensaje de error con id/aria.
 * Pasa al input cualquier otra prop (type, value, onChange, autoComplete...).
 * Con as="textarea" o as="select" cambia el tipo de control.
 */
function FormField({ id, label, error, hint, as: Control = 'input', children, ...inputProps }) {
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined

  return (
    <div className="form__field">
      <label htmlFor={id} className="form__label">
        {label}
      </label>
      <Control
        id={id}
        name={id}
        className={`form__input ${error ? 'form__input--invalid' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        {...inputProps}
      >
        {children}
      </Control>
      {hint && !error && (
        <p id={`${id}-hint`} className="form__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="form__error">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
