// Validaciones del lado del cliente: dan respuesta inmediata con los mismos límites que la API.
// La API vuelve a validar todo; esto solo mejora la experiencia.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateLogin({ email, password }) {
  const errors = {}
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Escribe un email válido.'
  if (!password) errors.password = 'Escribe tu contraseña.'
  return errors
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
