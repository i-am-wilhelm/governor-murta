// /donate, and anything under it, goes on to BackGold's donate page on its
// own address (GIVE_ORIGIN in wrangler.jsonc, https://give.governormurta.com).
// BackGold builds the organization's donate links (receipts, emailed asks,
// QR codes) as governormurta.com/donate, and this site owns that domain, so
// those links are forwarded with their path and query (the utm_* tags) kept.
// Carried over from the old site's Worker.
import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'

export const prerender = false

const FALLBACK = 'https://give.governormurta.com'

function giveOrigin(): string {
  const value = typeof env.GIVE_ORIGIN === 'string' ? env.GIVE_ORIGIN.trim().replace(/\/+$/, '') : ''
  return /^https:\/\/[a-z0-9.-]+$/i.test(value) ? value : FALLBACK
}

export const GET: APIRoute = ({ params, url }) => {
  const rest = params.rest ? `/${params.rest}` : '/'
  return new Response(null, {
    status: 302,
    headers: { Location: `${giveOrigin()}${rest}${url.search}`, 'Cache-Control': 'no-store' },
  })
}

export const HEAD = GET
