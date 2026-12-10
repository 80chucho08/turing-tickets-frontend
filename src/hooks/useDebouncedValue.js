import { useEffect, useState } from 'react'

/** Regresa `value` solo cuando deja de cambiar por `delay` ms (para no pedir a la API en cada tecla). */
export function useDebouncedValue(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
