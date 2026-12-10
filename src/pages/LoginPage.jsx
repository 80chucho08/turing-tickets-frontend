import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'

import FormField from '../components/FormField/FormField'
import { useAuth } from '../hooks/useAuth'
import { validateLogin } from '../utils/validation'
import './AuthPage.css'

const DEMO_ACCOUNTS = [
  { role: 'Admin', email: 'admin@example.com', password: 'Admin123!' },
  { role: 'Usuario', email: 'maria@example.com', password: 'Usuario123!' },
]

function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const location = useLocation()
  // Si llegó aquí desde una ruta protegida, regresamos a ella después del login.
  const redirectTo = location.state?.from ?? '/#tickets'

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated) return <Navigate to={redirectTo} replace />

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validateLogin(form)
    setErrors(validationErrors)
    setFormError('')
    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await login({ email: form.email.trim(), password: form.password })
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
        <h1 className="auth-page__title">Iniciar sesión</h1>
        <p className="auth-page__subtitle">Entra para levantar y dar seguimiento a tus tickets.</p>

        <form className="form" onSubmit={handleSubmit} noValidate>
          {formError && (
            <p className="form__alert" role="alert">
              {formError}
            </p>
          )}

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
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />

          <button type="submit" className="button button--primary button--block" disabled={isSubmitting}>
            {isSubmitting ? 'Entrando…' : 'Iniciar sesión'}
          </button>
        </form>

        <p className="auth-page__footer">
          ¿No tienes cuenta? <Link to="/register">Crea una aquí</Link>
        </p>

        <aside className="auth-page__demo" aria-label="Cuentas de prueba">
          <p className="auth-page__demo-title">Cuentas de prueba</p>
          <ul className="auth-page__demo-list">
            {DEMO_ACCOUNTS.map((account) => (
              <li key={account.email}>
                {account.role}: {account.email} / {account.password}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}

export default LoginPage
