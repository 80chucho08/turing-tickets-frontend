import { apiClient } from './client'

export const commentsApi = {
  list: (ticketId, options) => apiClient(`/tickets/${ticketId}/comments`, options),
  create: (ticketId, body) => apiClient(`/tickets/${ticketId}/comments`, { method: 'POST', body: { body } }),
}
