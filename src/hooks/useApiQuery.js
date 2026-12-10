import { useCallback, useEffect, useEffectEvent, useState } from 'react'

/**
 * Pide datos a la API y vuelve a pedirlos cuando cambia `key`.
 * - Cancela la petición anterior si la key cambia antes de que responda (AbortController).
 * - keepPreviousData: muestra los datos anteriores mientras carga (evita parpadeos al paginar).
 * - reload(): vuelve a pedir los mismos datos (p. ej. después de editar).
 *
 * Uso: const { data, error, isLoading, reload } = useApiQuery((signal) => api.list(params, { signal }), key)
 */
export function useApiQuery(request, key, { enabled = true, keepPreviousData = false } = {}) {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const requestKey = `${key}#${reloadCount}`

  // useEffectEvent: el efecto usa siempre la versión más reciente de `request`
  // sin tener que volver a ejecutarse cada vez que el componente se renderiza.
  const runRequest = useEffectEvent((signal) => request(signal))

  useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()

    runRequest(controller.signal)
      .then((data) => setResult({ key: requestKey, data, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setResult({ key: requestKey, data: null, error })
      })

    return () => controller.abort()
  }, [requestKey, enabled])

  const reload = useCallback(() => setReloadCount((count) => count + 1), [])

  const isCurrent = result.key === requestKey
  return {
    data: isCurrent || keepPreviousData ? result.data : null,
    error: isCurrent ? result.error : null,
    isLoading: enabled && !isCurrent,
    reload,
  }
}
