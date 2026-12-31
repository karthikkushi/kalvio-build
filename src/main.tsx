import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import { isBusinessKey, loadPreset } from './data/businesses'
import { CheckRoute, DemoRoute, HomeRoute, SectorRoute, StartRoute } from './routes'
import './styles/app.css'

/**
 * Every page arrives prerendered (scripts/postbuild.mjs). Load its code first, then start React:
 * - Our own pages: React takes over the page as it is, so words an owner has already typed stay.
 * - /demo pages, and links that change the page (?region=us): React draws it again in one go, with no blank frame.
 */
async function boot() {
  const root = document.getElementById('root')!
  const path = location.pathname.replace(/(.)\/$/, '$1')
  const demo = /^\/demo\/([\w-]+)$/.exec(path)
  const own = path === '/' ? HomeRoute : path === '/check' ? CheckRoute : path === '/start' ? StartRoute : path.startsWith('/websites/') ? SectorRoute : null
  if (demo) {
    const key = demo[1]
    await Promise.all([DemoRoute.load(), isBusinessKey(key) ? loadPreset(key).catch(() => null) : null])
  } else if (own) {
    await own.load()
  }
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  )
  // The 404 page is an empty shell, and nothing is prerendered in development.
  if (own && root.firstChild && !/[?&]region=/.test(location.search)) hydrateRoot(root, app)
  else createRoot(root).render(app)
}

boot()
