// /robots.txt: everything allowed but /preview and /api/, the search and
// answer-engine crawlers named, and the sitemap. @backgold/astro writes the
// file; it is served here because the package only adds the sitemap line
// when its own sitemap route is on, and this site writes its own sitemap.
import type { APIRoute } from 'astro'
import { getBackgold, robotsTxt } from '@backgold/astro/server'

export const prerender = false

const CRAWLERS = [
  'GPTBot',
  'ClaudeBot',
  'PerplexityBot',
  'Google-Extended',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'Perplexity-User',
  'Applebot-Extended',
  'Bingbot',
  'CCBot',
]

export const GET: APIRoute = async (context) => {
  const bg = await getBackgold(context)
  return new Response(robotsTxt({ siteUrl: bg.siteUrl, aiCrawlers: CRAWLERS, sitemap: true }), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
