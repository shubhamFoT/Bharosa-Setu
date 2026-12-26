declare module 'react-router-dom' {
  export const HashRouter: typeof import('./offlineRouter').HashRouter
  export const useLocation: typeof import('./offlineRouter').useLocation
}
