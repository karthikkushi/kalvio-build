import { preloadable } from './lib/preloadable'

export const HomeRoute = preloadable(() => import('./pages/Landing'))
export const DemoRoute = preloadable(() => import('./pages/Demo'))
export const CheckRoute = preloadable(() => import('./pages/Check'))
export const SectorRoute = preloadable(() => import('./pages/Sector'))
export const StartRoute = preloadable(() => import('./pages/Start'))
export const ShareRoute = preloadable(() => import('./pages/Share'))
export const NotFoundRoute = preloadable(() => import('./pages/NotFound'))
