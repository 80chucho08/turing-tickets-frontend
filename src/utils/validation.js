// Validaciones del lado del cliente: dan respuesta inmediata con los mismos límites que la API.
// La API vuelve a validar todo; esto solo mejora la experiencia.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateLogin({ email, password }) {
  const errors = {}
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Escribe un email válido.'
  if (!password) errors.password = 'Escribe tu contraseña.'
  return errors
}

export function validateTicket({ title, description, category_id }) {
  const errors = {}
  const cleanTitle = title.trim()
  const cleanDescription = description.trim()
  if (cleanTitle.length < 5) errors.title = 'Debe tener al menos 5 caracteres.'
  else if (cleanTitle.length > 150) errors.title = 'Debe tener como máximo 150 caracteres.'
  if (cleanDescription.length < 10) errors.description = 'Describe el problema con al menos 10 caracteres.'
  else if (cleanDescription.length > 5000) errors.description = 'Debe tener como máximo 5000 caracteres.'
  if (!category_id) errors.category_id = 'Selecciona una categoría.'
  return errors
}

export function validateComment(body) {
  const clean = body.trim()
  if (!clean) return 'Escribe un comentario.'
  if (clean.length > 2000) return 'Debe tener como máximo 2000 caracteres.'
  return ''
}

export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Debe tener al menos 2 caracteres.'
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Escribe un email válido.'
  if (password.length < 8) errors.password = 'Debe tener al menos 8 caracteres.'
  else if (password.length > 72) errors.password = 'Debe tener como máximo 72 caracteres.'
  if (confirmPassword !== password) errors.confirmPassword = 'Las contraseñas no coinciden.'
  return errors
}
