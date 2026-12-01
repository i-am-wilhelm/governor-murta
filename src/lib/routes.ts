// The site's indexable routes, in one list: BackGold's own pages and entries
// (from its sitemap, each with the date it last changed there) and the topic
// pages kept in code (src/lib/campaign.ts, TOPICS). sitemap.xml and llms.txt
// are both written from this list, so every address in one is in the other.
//
// /preview and /api/ are never listed (robots.txt disallows them), and
// /donate is not a page: it forwards to BackGold's donate page.

import type { BackgoldContent } from '@backgold/content'
import { BACKGOLD_PAGES, TOPICS, builtLastmod, later } from './campaign'

export interface Route {
  path: string
  label: string
  llms: string
  lastmod: string | null
}

const HIDDEN = [/^\/preview(\/|$)/, /^\/api(\/|$)/, /^\/donate(\/|$)/]

function isoDate(value: string | null | undefined): string | null {
  const time = value ? Date.parse(value) : Number.NaN
  return Number.isFinite(time) ? new Date(time).toISOString() : null
}

export async function routesFor(client: BackgoldContent, siteUrl: string): Promise<Route[]> {
  const [{ urls }, { site }] = await Promise.all([client.sitemap(), client.site()])
  const hosts = new Set([site.domain.toLowerCase(), new URL(siteUrl).host.toLowerCase()])
  const topicPaths = new Set(TOPICS.map((t) => t.path))
  const routes = new Map<string, Route>()

  for (const { url, updated_at } of urls) {
    let at: URL
    try {
      at = new URL(url, siteUrl)
    } catch {
      continue
    }
    if (!hosts.has(at.host.toLowerCase())) continue
    const path = at.pathname
    if (routes.has(path) || topicPaths.has(path) || HIDDEN.some((re) => re.test(path))) continue
    const known = BACKGOLD_PAGES[path]
    routes.set(path, {
      path,
      label: known?.label ?? path.replace(/^\//, ''),
      llms: known?.llms ?? 'a page on the campaign site',
      lastmod: isoDate(updated_at),
    })
  }
  if (!routes.has('/')) routes.set('/', { path: '/', ...BACKGOLD_PAGES['/']!, lastmod: null })

  // A topic page draws the home page's sections, so it changes when its own
  // files do (the commit date, set at build time) or when the home page does.
  const home = routes.get('/')?.lastmod ?? null
  const topics = TOPICS.map((t): Route => ({
    path: t.path,
    label: t.label,
    llms: t.llms,
    lastmod: t.draws.length > 0 ? later(builtLastmod(t.path), home) : builtLastmod(t.path),
  }))

  const [first, ...rest] = [...routes.values()].sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : 0))
  return [first!, ...topics, ...rest]
}

/** When `path` last changed in BackGold, or null. */
export async function modifiedOf(client: BackgoldContent, siteUrl: string, path: string): Promise<string | null> {
  try {
    const { urls } = await client.sitemap()
    for (const { url, updated_at } of urls) {
      if (new URL(url, siteUrl).pathname === path) return isoDate(updated_at)
    }
  } catch {
    // The page is drawn without the date.
  }
  return null
}
