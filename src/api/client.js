import { tokenStorage } from './tokenStorage'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

/** Error de la API con el código HTTP y, si es de validación (422), los errores por campo. */
export class ApiError extends Error {
  constructor(status, message, fieldErrors = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

// Se llama cuando la API rechaza el token (expiró o es inválido). Lo registra el AuthProvider.
let onUnauthorized = null
export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler
}

/** Traduce los errores de validación de Pydantic (vienen en inglés) a mensajes en español. */
function translateValidationError(err) {
  const ctx = err.ctx ?? {}
  switch (err.type) {
    case 'missing':
      return 'Este campo es obligatorio.'
    case 'string_too_short':
      return ctx.min_length === 1 ? 'Este campo es obligatorio.' : `Debe tener al menos ${ctx.min_length} caracteres.`
    case 'string_too_long':
      return `Debe tener como máximo ${ctx.max_length} caracteres.`
    case 'greater_than':
      return 'Selecciona una opción válida.'
    case 'enum':
      return 'Selecciona una opción válida.'
    case 'value_error':
      // Los validadores propios ya traen el mensaje en español: "Value error, <mensaje>"
      return err.msg.includes('email') ? 'Escribe un email válido.' : err.msg.replace(/^Value error, /, '')
    default:
      return err.msg
  }
}

/**
 * FastAPI regresa `detail` como texto (errores propios) o como lista (validación de Pydantic).
 * Lo convertimos a un mensaje legible y a un objeto { campo: mensaje } para los formularios.
 */
function parseErrorDetail(detail) {
  if (typeof detail === 'string') return { message: detail, fieldErrors: {} }

  if (Array.isArray(detail)) {
    const fieldErrors = {}
    for (const err of detail) {
      const field = err.loc?.at(-1)
      if (field && !fieldErrors[field]) fieldErrors[field] = translateValidationError(err)
    }
    return { message: 'Revisa los datos del formulario.', fieldErrors }
  }

  return { message: 'Ocurrió un error inesperado.', fieldErrors: {} }
}

/** Arma el query string ignorando valores vacíos: { status: '', page: 2 } → "?page=2" */
function buildQuery(params) {
  if (!params) return ''
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') search.append(key, value)
  }
  const query = search.toString()
  return query ? `?${query}` : ''
}

/**
 * Cliente HTTP de la app. Agrega el token, serializa el body y convierte errores en ApiError.
 * Uso: apiClient('/tickets', { params: { page: 2 } }) · apiClient('/tickets', { method: 'POST', body })
 */
export async function apiClient(path, { method = 'GET', body, params, signal } = {}) {
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  const token = tokenStorage.get()
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${API_URL}${path}${buildQuery(params)}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiError(0, 'No se pudo conectar con el servidor.')
  }

  if (response.status === 204) return null

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    // Token vencido o inválido: cerramos la sesión (no aplica al login con contraseña incorrecta).
    if (response.status === 401 && token) onUnauthorized?.()

    const { message, fieldErrors } = parseErrorDetail(data?.detail)
    throw new ApiError(response.status, message, fieldErrors)
  }

  return data
}
