import { apiClient } from './client'

export const ticketsApi = {
  /** params: { category_id, status, priority, search, page, limit } */
  list: (params, options) => apiClient('/tickets', { params, ...options }),
  get: (id, options) => apiClient(`/tickets/${id}`, options),
  create: (data) => apiClient('/tickets', { method: 'POST', body: data }),
  update: (id, data) => apiClient(`/tickets/${id}`, { method: 'PUT', body: data }),
  remove: (id) => apiClient(`/tickets/${id}`, { method: 'DELETE' }),
}
