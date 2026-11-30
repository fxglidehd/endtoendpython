import { useEffect, useState } from 'react'

// Runs an async loader whenever deps change; returns { data, loading, error }.
export function useAsync(loader, deps) {
  const [state, set] = useState({ data: null, loading: true, error: null })
  useEffect(() => {
    let live = true
    set((s) => ({ ...s, loading: true }))
    loader()
      .then((data) => live && set({ data, loading: false, error: null }))
      .catch((error) => live && set({ data: null, loading: false, error }))
    return () => { live = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return state
}
