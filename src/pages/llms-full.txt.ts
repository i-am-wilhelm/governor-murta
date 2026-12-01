// /llms-full.txt: every published BackGold page and entry as markdown, as
// @backgold/astro writes it. Served here because the package's llms routes
// are turned off in astro.config.mjs (the site writes its own /llms.txt).
import type { APIRoute } from 'astro'
import { getBackgold, llmsFullTxt } from '@backgold/astro/server'

export const prerender = false

export const GET: APIRoute = async (context) => {
  const bg = await getBackgold(context)
  if (bg.setup) return new Response('The site is not configured.\n', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } })
  return new Response(await llmsFullTxt(bg.client, bg.siteUrl), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
