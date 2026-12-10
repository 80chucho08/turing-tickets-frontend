import { apiClient } from './client'

// Solo admin: lista de usuarios (con role=admin, el personal al que se asignan tickets).
export const usersApi = {
  list: (params, options) => apiClient('/users', { params, ...options }),
}
