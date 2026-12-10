import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'

import FormField from '../components/FormField/FormField'
import { useAuth } from '../hooks/useAuth'
import { validateRegister } from '../utils/validation'
import './AuthPage.css'

const INITIAL_FORM = { name: '', email: '', password: '', confirmPassword: '' }

function RegisterPage() {
  const { register, isAuthenticated } = useAuth()

  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated) return <Navigate to="/#tickets" replace />

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validateRegister(form)
    setErrors(validationErrors)
    setFormError('')
    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)
    try {
      // confirmPassword solo existe en el front: la API rechaza campos desconocidos.
      await register({ name: form.name.trim(), email: form.email.trim(), password: form.password })
      // No navegamos aquí: al cambiar la sesión, el <Navigate> de arriba redirige.
    } catch (error) {
      setErrors(error.fieldErrors ?? {})
      setFormError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="auth-page container">
      <div className="auth-page__card">
        <h1 className="auth-page__title">Crear cuenta</h1>
        <p className="auth-page__subtitle">Regístrate gratis y levanta tu primer ticket.</p>

        <form className="form" onSubmit={handleSubmit} noValidate>
          {formError && (
            <p className="form__alert" role="alert">
              {formError}
            </p>
          )}

          <FormField
            id="name"
            label="Nombre"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <FormField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <FormField
            id="password"
            label="Contraseña"
            type="password"
            autoComplete="new-password"
            hint="Mínimo 8 caracteres."
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          <FormField
            id="confirmPassword"
            label="Confirmar contraseña"
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          <button type="submit" className="button button--primary button--block" disabled={isSubmitting}>
            {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>

        <p className="auth-page__footer">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </section>
  )
}

export default RegisterPage
