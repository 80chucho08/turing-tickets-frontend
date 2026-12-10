import { catalogsApi } from '../api/catalogs'
import { useApiQuery } from './useApiQuery'

/** Categorías, prioridades y estados para filtros y formularios. */
export function useCatalogs() {
  const { data, error, isLoading } = useApiQuery(
    (signal) => Promise.all([catalogsApi.categories({ signal }), catalogsApi.meta({ signal })]),
    'catalogs',
  )

  const [categories, meta] = data ?? [[], { priorities: [], statuses: [] }]
  return { categories, priorities: meta.priorities, statuses: meta.statuses, error, isLoading }
}
