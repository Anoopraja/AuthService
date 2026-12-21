import { useEffect, useState, useCallback } from 'react'
import { errorMessage } from '../api/client.js'

// A key makes stale data from the previously selected project invisible immediately.
export function useResource(loader, key = '') {
  const [version, setVersion] = useState(0)
  const [state, setState] = useState({ key: null, data: null, loading: true, error: '' })
  const reload = useCallback(() => setVersion(v => v + 1), [])
  useEffect(() => {
    let cancelled = false
    setState({ key, data: null, loading: true, error: '' })
    Promise.resolve().then(() => loader(key)).then(
      data => { if (!cancelled) setState({ key, data, loading: false, error: '' }) },
      error => { if (!cancelled) setState({ key, data: null, loading: false, error: errorMessage(error) }) }
    )
    return () => { cancelled = true }
  }, [loader, key, version])
  return { ...(state.key === key ? state : {data:null,loading:true,error:''}), reload }
}
