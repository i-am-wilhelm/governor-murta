// The campaign's own reads and the small conventions its components share.
//
// Two content types hold what the components print that a page section does
// not carry (CONTENT-PLAN.md has their fields):
//   site_details  one entry: the short name, the hex mark, the line under the
//                 name, email, hotline, footer blurb, the hero's figures,
//                 the tour's lead and the footer's liner notes
//   counties      one entry a county; Status "Played" or "Up next"
//   record        one entry a line of The Record: Year, Detail, Order
// Each is read once a request, however many sections ask (see `once`).
//
// Conventions an owner writes in BackGold, all documented in the README:
//   *words*            in a headline are drawn in gold (`emphasis`)
//   "TRK 01 · 03:39"   in a kicker is the track number and its duration (`trackOf`)
//   "39 | Counties"    in a figures list is a value and its label (`figure`)

import type { Section } from '@backgold/content'
import { safeHref } from '@backgold/astro/server'
import { text } from './format'

type Fields = Record<string, unknown>
interface Listed {
  title: string
  slug?: string
  fields?: Fields | null
}

const kept = new WeakMap<object, Map<string, Promise<unknown>>>()

/** One read per request, shared by every section that asks for it. */
function once<T>(locals: App.Locals, key: string, read: () => Promise<T>): Promise<T> {
  let reads = kept.get(locals)
  if (!reads) kept.set(locals, (reads = new Map()))
  let value = reads.get(key) as Promise<T> | undefined
  if (!value) reads.set(key, (value = read()))
  return value
}

/** The entries of a type, or none when the type does not exist yet. */
async function entriesOf(locals: App.Locals, type: string): Promise<Listed[]> {
  const bg = locals.backgold
  if (bg.setup !== null) return []
  try {
    // `include: 'fields'` is what makes a list carry each entry's field values;
    // without it the API sends titles only.
    const list = await bg.client.entries(type, { limit: 50, include: 'fields' })
    return ((list?.entries ?? []) as unknown as Listed[]).filter((e) => e && typeof e.title === 'string')
  } catch {
    return []
  }
}

function stringsOf(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => text(v)).filter((v): v is string => v !== null)
  const one = text(value)
  return one ? one.split('\n').map((s) => s.trim()).filter(Boolean) : []
}

export interface Details {
  shortName: string | null
  mark: string | null
  tagline: string | null
  email: string | null
  /** The email as a `mailto:` address, or null when it does not look like one. */
  emailHref: string | null
  hotline: string | null
  /** The hotline as a `tel:` address, or null when it has too few digits to dial. */
  hotlineHref: string | null
  footerBlurb: string | null
  heroFigures: string[]
  tourLead: string | null
  linerNotes: string[]
}

/** The site's details entry (the type's first entry), every field optional. */
export function detailsFor(locals: App.Locals): Promise<Details> {
  return once(locals, 'details', async () => {
    const [entry] = await entriesOf(locals, 'site_details')
    const f: Fields = entry?.fields ?? {}
    const hotline = text(f.hotline)
    return {
      shortName: text(f.short_name),
      mark: text(f.mark),
      tagline: text(f.tagline),
      email: text(f.email),
      emailHref: emailOf(text(f.email)),
      hotline,
      hotlineHref: telOf(hotline),
      footerBlurb: text(f.footer_blurb),
      heroFigures: stringsOf(f.hero_figures),
      tourLead: text(f.tour_lead),
      linerNotes: stringsOf(f.liner_notes),
    }
  })
}

function emailOf(email: string | null): string | null {
  return email && /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(email.trim()) ? `mailto:${email.trim()}` : null
}

/** "(425) 377-6304" → "tel:+14253776304"; a US number gets its +1. */
export function telOf(phone: string | null): string | null {
  if (!phone) return null
  const digits = phone.replace(/[^\d+]/g, '')
  const bare = digits.replace(/\D/g, '')
  if (bare.length < 7) return null
  if (digits.startsWith('+')) return `tel:+${bare}`
  return bare.length === 10 ? `tel:+1${bare}` : `tel:${bare}`
}

export interface County {
  name: string
  status: 'played' | 'next' | null
}

/** Every county entry, A to Z, with its tour status. */
export function countiesFor(locals: App.Locals): Promise<County[]> {
  return once(locals, 'counties', async () => {
    const entries = await entriesOf(locals, 'counties')
    return entries
      .map((e): County => {
        const status = (text(e.fields?.status) ?? '').toLowerCase()
        return {
          name: e.title.trim(),
          status: status.startsWith('play') ? 'played' : status.startsWith('up') || status.startsWith('next') ? 'next' : null,
        }
      })
      .sort((a, b) => a.name.localeCompare(b.name))
  })
}

export interface RecordLine {
  year: string | null
  label: string
  detail: string | null
}

/** The Record's lines, by their Order field (lowest first), then by year. */
export function recordFor(locals: App.Locals): Promise<RecordLine[]> {
  return once(locals, 'record', async () => {
    const entries = await entriesOf(locals, 'record')
    return entries
      .map((e) => ({
        order: Number.parseFloat(text(e.fields?.order) ?? '') ,
        year: text(e.fields?.year),
        label: e.title.trim(),
        detail: text(e.fields?.detail),
      }))
      .sort((a, b) => (Number.isFinite(a.order) ? a.order : 1e9) - (Number.isFinite(b.order) ? b.order : 1e9) || (a.year ?? '').localeCompare(b.year ?? ''))
      .map(({ year, label, detail }) => ({ year, label, detail }))
  })
}

/** A headline in parts: `*words*` come back marked for gold. */
export function emphasis(value: string): { text: string; em: boolean }[] {
  const parts: { text: string; em: boolean }[] = []
  const re = /\*([^*]+)\*/g
  let at = 0
  for (let m = re.exec(value); m; m = re.exec(value)) {
    if (m.index > at) parts.push({ text: value.slice(at, m.index), em: false })
    parts.push({ text: m[1]!, em: true })
    at = m.index + m[0].length
  }
  if (at < value.length) parts.push({ text: value.slice(at), em: false })
  return parts.filter((p) => p.text !== '')
}

/** A headline without its `*` marks, for places that draw plain text. */
export function plain(value: string | null): string | null {
  return value ? value.replace(/\*/g, '') : null
}

/** "TRK 01 · 03:39" → { no: "TRK 01", dur: "03:39" }. A kicker with no "·" is all number. */
export function trackOf(kicker: unknown): { no: string | null; dur: string | null } {
  const raw = text(kicker)
  if (!raw) return { no: null, dur: null }
  const [no, ...rest] = raw.split('·').map((s) => s.trim())
  return { no: no || null, dur: rest.join(' · ') || null }
}

/** "39 | Counties on the tour" → { value: "39", label: "Counties on the tour" }. */
export function figure(line: string): { value: string; label: string | null } {
  const [value, ...label] = line.split('|').map((s) => s.trim())
  return { value: value ?? line, label: label.join(' | ') || null }
}

/**
 * The address a section answers at, so the menus' `/#about` links and the
 * old site's shared links keep working. Keyed to the section's type and
 * layout, never to its words, so renaming a heading moves nothing.
 */
const ANCHORS: Record<string, string> = {
  'Hero:cover': 'top',
  'About:letter': 'about',
  'Portfolio:strip': 'stage',
  'Map:directory': 'tour',
  'Issues:cards': 'set',
  'Issues:drawer': 'voices',
  'Issues:numbered': 'join',
  'Issues:steps': 'set',
  'Cta:banner': 'drop',
}

export function anchorOf(section: Section): string | undefined {
  return ANCHORS[`${section.type}:${section.variant ?? ''}`]
}

/** The site's social links, each with a handle read from its address when it has one. */
export function socialOf(social: { platform: string; url: string }[]): { label: string; handle: string | null; href: string }[] {
  return social.flatMap(({ platform, url }) => {
    const href = safeHref(url)
    if (!href) return []
    const label = platform === 'twitter' || platform === 'x' ? 'X' : platform.charAt(0).toUpperCase() + platform.slice(1)
    let handle: string | null = null
    try {
      const first = new URL(href).pathname.split('/').filter(Boolean)[0] ?? ''
      if (first.startsWith('@')) handle = first
      else if (/^(instagram|tiktok|twitter|x)$/.test(platform) && /^[\w.]+$/.test(first)) handle = `@${first}`
    } catch {
      handle = null
    }
    return [{ label, handle, href }]
  })
}

/** A row's list field (`includes`): an array of strings or one line each. */
export function linesOf(value: unknown): string[] {
  return stringsOf(value)
}
