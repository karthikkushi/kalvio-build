/**
 * Server entry used only at build time (see package.json "build" and scripts/postbuild.mjs).
 * Renders every business in every theme to static HTML, so the first screen paints before JavaScript.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import App from './App'
import { SECTORS, sectorMeta } from './data/sectors'
import type { BusinessPreset } from './data/types'
import { buildDemo } from './lib/demo'
import { stockImage } from './lib/stock'
import { CHECK_DESCRIPTION, CHECK_TITLE } from './pages/Check'
import { DemoView } from './pages/DemoView'
import { CheckRoute, HomeRoute, SectorRoute, StartRoute } from './routes'
import { START_DESCRIPTION, START_TITLE } from './start/meta'
import { THEME_KEYS, THEMES } from './themes'

const modules = import.meta.glob<Record<string, BusinessPreset>>('./data/businesses/*.ts', { eager: true })

export const presets: BusinessPreset[] = Object.entries(modules)
  .filter(([path]) => !path.endsWith('/index.ts'))
  .map(([path, mod]) => mod[path.match(/\/(\w+)\.ts$/)![1]])

export const themeKeys = THEME_KEYS

export function render(preset: BusinessPreset, themeKey: (typeof THEME_KEYS)[number], origin: string) {
  const ctx = buildDemo(preset, new URLSearchParams({ theme: themeKey }), `${origin}/demo/${preset.key}`)
  // The seasonal banner is left to the browser so a stale build never shows last month's offer.
  ctx.offer = null
  const html = renderToString(<DemoView ctx={ctx} />)
  const hero = stockImage(preset.key, preset.hero.image)
  const theme = THEMES[themeKey]
  return {
    html,
    title: `${ctx.name} | ${preset.label} in ${ctx.area}, ${ctx.city}`,
    description: preset.description.replace(/\{(\w+)\}/g, (_, k: 'name' | 'area' | 'city') => ctx.vars[k]),
    hero,
    themeColor: theme.colors.bg,
    displayFont: theme.fonts.display,
    displayWeight: theme.fonts.displayWeight,
  }
}

/** One of our own pages, through the same tree as src/main.tsx, so React can take it over in the browser. */
async function renderPage(path: string) {
  await Promise.all([HomeRoute.load(), CheckRoute.load(), SectorRoute.load(), StartRoute.load()])
  return renderToString(
    <StrictMode>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </StrictMode>,
  )
}

export const renderLanding = () => renderPage('/')

/** The free website check, prerendered into dist/check.html. */
export const renderCheck = async () => ({ html: await renderPage('/check'), title: CHECK_TITLE, description: CHECK_DESCRIPTION })

/** The guided start for owners who aren't sure, prerendered into dist/start.html. */
export const renderStart = async () => ({ html: await renderPage('/start'), title: START_TITLE, description: START_DESCRIPTION })

/** One page per kind of business, prerendered into dist/websites/<slug>.html. */
export const renderSectors = () =>
  Promise.all(SECTORS.map(async (s) => ({ ...sectorMeta(s), key: s.key, slug: s.slug, html: await renderPage(`/websites/${s.slug}`) })))

/** What the edge function needs to personalise a page, keyed by business. */
export function defaults() {
  return Object.fromEntries(
    presets.map((p) => [
      p.key,
      {
        label: p.label,
        region: p.region,
        theme: p.defaultTheme,
        description: p.description,
        name: p.demo.name,
        area: p.demo.area,
        city: p.demo.city,
      },
    ]),
  )
}
