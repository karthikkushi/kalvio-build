/**
 * Server entry used only at build time (see package.json "build" and scripts/postbuild.mjs).
 * Renders every business in every theme to static HTML, so the first screen paints before JavaScript.
 */
import { renderToString } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router'
import { SECTORS, sectorMeta } from './data/sectors'
import type { BusinessPreset } from './data/types'
import { buildDemo } from './lib/demo'
import { stockImage } from './lib/stock'
import Check, { CHECK_DESCRIPTION, CHECK_TITLE } from './pages/Check'
import { DemoView } from './pages/DemoView'
import Landing from './pages/Landing'
import SectorPage from './pages/Sector'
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

/** The agency landing page, prerendered into dist/index.html. */
export function renderLanding() {
  return renderToString(
    <MemoryRouter initialEntries={['/']}>
      <Landing />
    </MemoryRouter>,
  )
}

/** The free website check, prerendered into dist/check.html. */
export function renderCheck() {
  const html = renderToString(
    <MemoryRouter initialEntries={['/check']}>
      <Check />
    </MemoryRouter>,
  )
  return { html, title: CHECK_TITLE, description: CHECK_DESCRIPTION }
}

/** One page per kind of business, prerendered into dist/websites/<slug>.html. */
export function renderSectors() {
  return SECTORS.map((s) => ({
    ...sectorMeta(s),
    key: s.key,
    slug: s.slug,
    html: renderToString(
      <MemoryRouter initialEntries={[`/websites/${s.slug}`]}>
        <Routes>
          <Route path="/websites/:slug" element={<SectorPage />} />
        </Routes>
      </MemoryRouter>,
    ),
  }))
}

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
