import { useSyncExternalStore, type PropsWithChildren } from 'react'
export function HashRouter({ children }: PropsWithChildren) {
  return <>{children}</>
}
function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
export function useLocation() {
  return {
    pathname: useSyncExternalStore(
      subscribe,
      () => location.hash.slice(1) || '/',
    ),
  }
}
