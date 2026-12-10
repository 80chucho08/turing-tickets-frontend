import { apiClient } from './client'

export const authApi = {
  login: (credentials) => apiClient('/auth/login', { method: 'POST', body: credentials }),
  register: (data) => apiClient('/auth/register', { method: 'POST', body: data }),
  me: () => apiClient('/auth/me'),
}
