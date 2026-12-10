import { apiClient } from './client'

// Endpoints públicos con los valores para filtros y formularios.
export const catalogsApi = {
  categories: (options) => apiClient('/categories', options),
  meta: (options) => apiClient('/meta', options),
}
