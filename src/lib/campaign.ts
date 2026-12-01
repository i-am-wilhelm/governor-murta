// What the site says about the campaign in code: the pages drawn from the
// home page's sections (/about, /platform, /tour, /voices), the questions
// page (/faq), llms.txt, the sitemap's own routes and every page's JSON-LD.
//
// One list, TOPICS, is the route list. The pages, the sitemap
// (src/pages/sitemap.xml.ts) and llms.txt (src/pages/llms.txt.ts) all read
// it, so the three cannot drift apart. Adding a page here means adding its
// file in src/pages/ too.
//
// The words on these pages are the home page's own sections, read from
// BackGold on each request, so an edit there shows here as well. The short
// introductions, the questions and llms.txt are the only copy kept in code;
// every fact in them is already on the site. Add no claim, quote,
// endorsement or position here that the campaign has not published.

import type { MenuItem, Section } from '@backgold/content'
import { text } from './format'

declare const __LASTMOD__: Record<string, string>

export const SITE = 'https://governormurta.com'

export const IDS = {
  website: `${SITE}/#website`,
  homepage: `${SITE}/#webpage`,
  person: `${SITE}/#justin-murta`,
  campaign: `${SITE}/#campaign`,
  lpwa: `${SITE}/#lpwa`,
}

/**
 * The designer's signature in the footer, as on lpwa.org: the mark, the line
 * and the name, linked to the studio, and under it a quiet link to the
 * designer's page.
 *
 * `about` is that second link's address. lpwa.org's is to be
 * https://iamwilhelm.com/about, which does not exist yet (it answers 404), so
 * it is null here and the link is not drawn. Set it once the page is live.
 */
export const DESIGNER: { name: string; line: string; url: string; about: string | null; aboutLabel: string } = {
  name: 'Websites by Wilhelm',
  line: 'Designed and built by',
  url: 'https://iamwilhelm.com',
  about: null,
  aboutLabel: 'About the designer',
}

export const PHONE = { shown: '(425) 377-6304', e164: '+1-425-377-6304' }

/** The share card in public/images, and what it shows. */
export const SHARE_CARD = { path: '/images/social-card.jpg', width: 1200, height: 630, alt: 'Justin Murta for Governor, Stoke the Fire.' }

export interface Faq {
  q: string
  a: string
}

/** The questions on /faq, word for word what its FAQPage markup says. */
export const FAQS: Faq[] = [
  {
    q: 'Who is Justin Murta?',
    a: 'Justin Murta is the Libertarian candidate for Governor of Washington in 2028. He served eight years in the U.S. Marine Corps (1996 to 2004), has worked more than 25 years in insurance and benefits, and is a DJ and recording artist who has played 34 countries. He lives in Snohomish with his wife and two daughters.',
  },
  {
    q: 'What office is Justin Murta running for, and when is the election?',
    a: 'Justin Murta is running for Governor of Washington in the 2028 election. His campaign paperwork is filed with the Washington Public Disclosure Commission.',
  },
  {
    q: 'What party is Justin Murta running with?',
    a: 'Justin Murta is running as a Libertarian and is endorsed by the Libertarian Party of Washington.',
  },
  {
    q: "What is Justin Murta's platform?",
    a: 'The platform, called The Set, has four priorities: affordability (review every budget line, cut programs that mainly sustain their own administration, return savings to taxpayers), individual rights (protect personal choices about property, speech, and conduct), small business (reduce permitting burdens and B&O tax on the smallest operators), and housing (remove state rules that block home construction).',
  },
  {
    q: 'Has Justin Murta run for office before?',
    a: 'Yes. He ran for Washington Insurance Commissioner in 2016 as a Libertarian, receiving 99,181 votes, and again in 2024 on the Republican line, receiving 189,582 votes, for a combined 288,763 votes statewide.',
  },
  {
    q: 'What is the 39 County Tour?',
    a: 'Justin Murta is traveling to all 39 counties in Washington to meet residents in person. The campaign site tracks the tour county by county.',
  },
  {
    q: 'What is Voices of Washington?',
    a: "Voices of Washington is the campaign's voicemail line at (425) 377-6304, where residents leave messages about what they want from their state government. Messages may be used in campaign media.",
  },
  {
    q: "How can I support Justin Murta's campaign?",
    a: 'You can donate or join the volunteer crew at governormurta.com, check or update your Washington voter registration at voter.votewa.gov, and join the Libertarian Party of Washington through the guide at governormurta.com/join.',
  },
]

/** The Set's four priorities in plain terms: /platform's summary and its ItemList. */
export const PRIORITIES = [
  { name: 'Affordability', text: 'Review every budget line, cut programs that mainly sustain their own administration, and return savings to taxpayers.' },
  { name: 'Individual rights', text: 'Protect personal choices about property, speech, and conduct, and limit government intervention.' },
  { name: 'Small business', text: 'Reduce permitting burdens and B&O tax on the smallest operators.' },
  { name: 'Housing', text: 'Remove state rules that block home construction.' },
]

export interface Topic {
  key: string
  path: string
  /** Under 60 characters. */
  title: string
  /** Under 160 characters. */
  description: string
  h1: string
  kicker: string
  /** The breadcrumb's and llms.txt's name for the page. */
  label: string
  /** What llms.txt says is on the page. */
  llms: string
  /** The paragraphs under the heading. */
  intro: string[]
  /** The home page's sections drawn here, as '<Type>:<layout>', in this order. */
  draws: string[]
  /** A short list drawn after the sections. */
  list?: { heading: string; items: { name: string; text: string }[] }
  /** The buttons that close the page: links to other pages on the site. */
  more: { href: string; label: string }[]
  /** The home page address this page took over in the menus. */
  anchor?: string
  /** The link the home page's section carries to this page. */
  teaser?: string
}

export const TOPICS: Topic[] = [
  {
    key: 'about',
    path: '/about',
    title: 'About Justin Murta · Libertarian for Governor',
    description: 'Justin Murta is a Marine Corps veteran, a DJ and recording artist who has played 34 countries, a 25-year benefits executive, and a Libertarian for Governor.',
    h1: 'About Justin Murta',
    kicker: 'Justin Murta · Libertarian for Governor of Washington · 2028',
    label: 'About Justin',
    llms: 'biography, service, career, music, education, electoral history',
    intro: [
      'Justin Murta is the Libertarian candidate for Governor of Washington in the 2028 election, endorsed by the Libertarian Party of Washington. He is a U.S. Marine Corps veteran (1996 to 2004), a DJ and recording artist who has performed in 34 countries, and an insurance and benefits executive with more than 25 years in the field.',
      'He lives in Snohomish with his wife and two daughters. His campaign paperwork is filed with the Washington Public Disclosure Commission.',
    ],
    draws: ['About:letter', 'Issues:rows', 'StatCards:wall', 'About:books'],
    list: {
      heading: 'On the ballot before',
      items: [
        { name: '2016', text: 'Washington Insurance Commissioner, Libertarian: 99,181 votes.' },
        { name: '2024', text: 'Washington Insurance Commissioner, Republican line: 189,582 votes.' },
        { name: 'Combined', text: '288,763 votes statewide across both races.' },
      ],
    },
    more: [
      { href: '/platform', label: 'See the full platform' },
      { href: '/tour', label: 'The 39 County Tour' },
      { href: '/faq', label: 'Questions and answers' },
    ],
    anchor: '#about',
    teaser: "Read Justin's full story",
  },
  {
    key: 'platform',
    path: '/platform',
    title: "The Set: Justin Murta's Platform for Washington",
    description: "The Set is Justin Murta's platform for Governor of Washington. Four priorities: affordability, individual rights, small business, and housing.",
    h1: "The Set: Justin Murta's Platform for Washington",
    kicker: 'The platform · 04 planks',
    label: 'The Set',
    llms: 'platform and priorities',
    intro: [
      "The Set is Justin Murta's platform for Governor of Washington. It has four priorities: affordability, individual rights, small business, and housing.",
    ],
    draws: ['Issues:cards'],
    list: { heading: 'The four priorities, in plain terms', items: PRIORITIES },
    more: [
      { href: '/about', label: 'About Justin' },
      { href: '/tour', label: 'The 39 County Tour' },
      { href: '/faq', label: 'Questions and answers' },
    ],
    anchor: '#set',
    teaser: 'See the full platform',
  },
  {
    key: 'tour',
    path: '/tour',
    title: 'The 39 County Tour · Justin Murta for Governor',
    description: 'Justin Murta is taking his campaign for Governor to all 39 Washington counties to meet residents in person. Follow the tour county by county.',
    h1: 'The 39 County Tour',
    kicker: 'Live · all 39 counties',
    label: '39 County Tour',
    llms: 'county-by-county tour tracker',
    intro: [
      'Justin Murta is traveling to all 39 counties in Washington to meet residents in person. This page tracks the tour county by county: the counties already played, the one up next, and the ones still to come.',
      'Pick your county to pin it, then join the crew to get told when Justin is coming to town.',
    ],
    draws: ['Map:directory'],
    more: [
      { href: '/#crew', label: 'Join the crew' },
      { href: '/voices', label: 'Voices of Washington' },
      { href: '/about', label: 'About Justin' },
    ],
    anchor: '#tour',
    teaser: 'Open the tour page',
  },
  {
    key: 'voices',
    path: '/voices',
    title: 'Voices of Washington · Justin Murta for Governor',
    description: "Voices of Washington is the campaign's voicemail line. Call (425) 377-6304 and tell Justin Murta what you want from your state government.",
    h1: 'Voices of Washington',
    kicker: 'Open mic · (425) 377-6304',
    label: 'Voices of Washington',
    llms: 'voicemail line and sampler',
    intro: [
      "Voices of Washington is the campaign's voicemail line at (425) 377-6304. Residents call and leave a message about what they want from their state government. Messages may be used in campaign media.",
      'The Pit is a sampler that runs in the browser, on this page, for remixing Voices of Washington messages.',
    ],
    draws: ['Issues:drawer'],
    more: [
      { href: '/tour', label: 'The 39 County Tour' },
      { href: '/platform', label: 'See the full platform' },
      { href: '/faq', label: 'Questions and answers' },
    ],
    anchor: '#voices',
    teaser: 'Open the Voices page',
  },
  {
    key: 'faq',
    path: '/faq',
    title: 'Justin Murta for Governor: Questions and Answers',
    description: 'Answers to common questions about Justin Murta, Libertarian candidate for Governor of Washington in 2028: who he is, his platform, and how to help.',
    h1: 'Justin Murta for Governor: Questions and Answers',
    kicker: 'Questions and answers',
    label: 'FAQ',
    llms: 'common questions about Justin and the campaign',
    intro: [],
    draws: [],
    more: [
      { href: '/about', label: 'About Justin' },
      { href: '/platform', label: 'See the full platform' },
      { href: '/join', label: 'Join the Party' },
    ],
  },
]

export function topicOf(key: string): Topic {
  const topic = TOPICS.find((t) => t.key === key)
  if (!topic) throw new Error(`No topic "${key}" in src/lib/campaign.ts`)
  return topic
}

/** The topic page a home page section links to, by the section's type and layout. */
export function teaserFor(section: Section): Topic | undefined {
  const key = `${section.type}:${section.variant ?? ''}`
  return TOPICS.find((t) => t.teaser && t.draws[0] === key)
}

/** What llms.txt says about BackGold's own pages. */
export const BACKGOLD_PAGES: Record<string, { label: string; llms: string }> = {
  '/': { label: 'Home', llms: 'candidate bio, platform, tour, media, donate' },
  '/join': { label: 'Join the Party', llms: 'guide to registering to vote and joining the Libertarian Party of Washington' },
}

/** A route's last change: the git commit date of its files, set at build time (astro.config.mjs). */
export function builtLastmod(path: string): string | null {
  const all = typeof __LASTMOD__ === 'object' && __LASTMOD__ ? __LASTMOD__ : {}
  return all[path] ?? null
}

/** The later of two ISO dates; null when neither is one. */
export function later(a: string | null | undefined, b: string | null | undefined): string | null {
  const times = [a, b].map((v) => (v ? Date.parse(v) : Number.NaN)).filter((t) => Number.isFinite(t))
  return times.length > 0 ? new Date(Math.max(...times)).toISOString() : null
}

// ---- the menus ----------------------------------------------------------

/**
 * The menus as BackGold holds them, with each link to a home page section
 * that now has a page of its own (`/#about`) sent to that page (`/about`).
 * The sections keep their addresses, so links already shared still land.
 * Once the menus in BackGold name the pages themselves this changes nothing.
 */
export function routed(items: readonly MenuItem[], siteUrl: string): MenuItem[] {
  const origin = new URL(siteUrl).origin
  return items.map((item) => {
    let url = item.url
    let external = item.external
    try {
      const at = url ? new URL(url, siteUrl) : null
      const topic = at && at.origin === origin && at.pathname === '/' && !at.search ? TOPICS.find((t) => t.anchor === at.hash) : undefined
      if (topic) {
        url = topic.path
        external = false
      }
    } catch {
      // An address that is not one is left for the menu to drop.
    }
    return { ...item, url, external, children: routed(item.children, siteUrl) }
  })
}

/** The footer menu with a link to each topic page no link in it reaches yet (the questions page). */
export function withTopics(items: MenuItem[], siteUrl: string): MenuItem[] {
  const paths = new Set<string>()
  const walk = (list: MenuItem[]) => {
    for (const i of list) {
      try {
        if (i.url) paths.add(new URL(i.url, siteUrl).pathname)
      } catch {
        // not an address
      }
      walk(i.children)
    }
  }
  walk(items)
  const missing = TOPICS.filter((t) => !paths.has(t.path))
  if (missing.length === 0) return items
  const group = items.find((i) => i.children.length > 0)
  const like = group?.children[0] ?? items.find((i) => i.url)
  if (!like) return items
  const added = missing.map((t): MenuItem => ({ ...like, id: `topic-${t.key}`, label: t.label, url: t.path, external: false, header_button: false, children: [] }))
  return group ? items.map((i) => (i === group ? { ...i, children: [...i.children, ...added] } : i)) : [...items, ...added]
}

/** Every address in a menu, in order. */
export function addressesOf(items: readonly MenuItem[]): string[] {
  return items.flatMap((i) => [...(i.url ? [i.url] : []), ...addressesOf(i.children)])
}

// ---- JSON-LD ------------------------------------------------------------

const CONTEXT = 'https://schema.org'

function graph(nodes: object[]): object[] {
  return [{ '@context': CONTEXT, '@graph': nodes }]
}

function crumbs(trail: { name: string; path: string }[]): object {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE}${c.path}` })),
  }
}

/** The candidate by reference: the full node is on the home page. */
const PERSON_REF = { '@type': 'Person', '@id': IDS.person, name: 'Justin Murta', url: `${SITE}/` }
const LPWA = { '@type': 'Organization', '@id': IDS.lpwa, name: 'Libertarian Party of Washington', url: 'https://lpwa.org' }

/** Profile addresses split in two: the campaign's own accounts, and Justin's. */
export function profiles(urls: string[]): { person: string[]; campaign: string[] } {
  const seen = new Set<string>()
  const person: string[] = []
  const campaign: string[] = []
  for (const url of urls) {
    if (!/^https:\/\//i.test(url) || seen.has(url)) continue
    let host: string
    try {
      host = new URL(url).host.toLowerCase()
    } catch {
      continue
    }
    if (host === 'governormurta.com' || host.endsWith('.governormurta.com')) continue
    seen.add(url)
    ;(/electjustinmurta/i.test(url) ? campaign : person).push(url)
  }
  return { person, campaign }
}

/** The home page's graph: the site, the page, the candidate, the committee and the party. */
export function homeJsonLd(input: { sameAs: { person: string[]; campaign: string[] }; email: string | null; modified: string | null }): object[] {
  const { sameAs, email, modified } = input
  return graph([
    {
      '@type': 'WebSite',
      '@id': IDS.website,
      url: `${SITE}/`,
      name: 'Governor Murta',
      alternateName: 'Justin Murta for Governor',
      description: 'Official campaign site of Justin Murta, Libertarian candidate for Governor of Washington in 2028.',
      inLanguage: 'en-US',
      publisher: { '@id': IDS.campaign },
      creator: { '@type': 'Organization', name: DESIGNER.name, url: DESIGNER.url },
    },
    {
      '@type': 'ProfilePage',
      '@id': IDS.homepage,
      url: `${SITE}/`,
      name: 'Justin Murta for Governor · Washington 2028',
      description: 'Justin Murta, Libertarian for Governor of Washington in 2028. Marine, DJ, and 25-year benefits executive touring all 39 counties.',
      isPartOf: { '@id': IDS.website },
      about: { '@id': IDS.person },
      mainEntity: { '@id': IDS.person },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}${SHARE_CARD.path}`, width: SHARE_CARD.width, height: SHARE_CARD.height },
      inLanguage: 'en-US',
      ...(modified ? { dateModified: modified } : {}),
    },
    {
      '@type': 'Person',
      '@id': IDS.person,
      name: 'Justin Murta',
      url: `${SITE}/`,
      image: `${SITE}/images/portrait.jpg`,
      description:
        'Justin Murta is the Libertarian candidate for Governor of Washington in the 2028 election, endorsed by the Libertarian Party of Washington. He is a U.S. Marine Corps veteran (1996 to 2004), a DJ and recording artist who has performed in 34 countries, and an insurance and benefits executive with more than 25 years in the field.',
      jobTitle: 'Senior Vice President of Sales and Marketing',
      worksFor: { '@type': 'Organization', name: 'Acrisure' },
      hasOccupation: [
        { '@type': 'Occupation', name: 'Insurance and benefits executive' },
        { '@type': 'Occupation', name: 'DJ and recording artist' },
      ],
      homeLocation: {
        '@type': 'Place',
        name: 'Snohomish, Washington',
        address: { '@type': 'PostalAddress', addressLocality: 'Snohomish', addressRegion: 'WA', addressCountry: 'US' },
      },
      nationality: { '@type': 'Country', name: 'United States' },
      affiliation: { '@id': IDS.lpwa },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'University of Missouri-Kansas City' },
        { '@type': 'CollegeOrUniversity', name: 'Bellevue College' },
        { '@type': 'CollegeOrUniversity', name: 'University of Sunderland' },
      ],
      knowsAbout: [
        'Washington State government',
        'State budget and affordability',
        'Individual rights',
        'Small business permitting and B&O tax',
        'Housing supply',
        'Health insurance and employee benefits',
        'Music production and DJ performance',
      ],
      ...(sameAs.person.length > 0 ? { sameAs: sameAs.person } : {}),
    },
    {
      '@type': 'Organization',
      '@id': IDS.campaign,
      name: 'Justin Murta for WA Governor',
      alternateName: ['Murta for Governor', 'Governor Murta'],
      url: `${SITE}/`,
      logo: `${SITE}/apple-touch-icon.png`,
      description: 'Campaign committee for Justin Murta, Libertarian candidate for Governor of Washington, 2028. Registered with the Washington Public Disclosure Commission.',
      founder: { '@id': IDS.person },
      areaServed: { '@type': 'State', name: 'Washington' },
      telephone: PHONE.e164,
      ...(email ? { email } : {}),
      contactPoint: { '@type': 'ContactPoint', contactType: 'Campaign office', telephone: PHONE.e164, areaServed: 'US-WA', availableLanguage: 'English' },
      ...(sameAs.campaign.length > 0 ? { sameAs: sameAs.campaign } : {}),
    },
    LPWA,
  ])
}

/** A topic page's graph. Its WebSite and Person are the home page's, named by @id. */
export function topicJsonLd(topic: Topic, modified: string | null): object[] {
  const url = `${SITE}${topic.path}`
  const page = {
    '@id': `${url}#webpage`,
    url,
    name: topic.h1,
    description: topic.description,
    isPartOf: { '@id': IDS.website },
    inLanguage: 'en-US',
    ...(modified ? { dateModified: modified } : {}),
  }
  const trail = crumbs([{ name: 'Home', path: '/' }, { name: topic.label, path: topic.path }])
  switch (topic.key) {
    case 'about':
      return graph([{ '@type': 'ProfilePage', ...page, about: { '@id': IDS.person }, mainEntity: PERSON_REF }, trail])
    case 'platform':
      return graph([
        { '@type': 'WebPage', ...page, about: PERSON_REF, mainEntity: { '@id': `${url}#priorities` } },
        {
          '@type': 'ItemList',
          '@id': `${url}#priorities`,
          name: 'The Set: four priorities',
          numberOfItems: PRIORITIES.length,
          itemListElement: PRIORITIES.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, description: p.text })),
        },
        trail,
      ])
    case 'faq':
      return graph([
        {
          '@type': 'FAQPage',
          ...page,
          '@id': `${url}#faq`,
          about: PERSON_REF,
          mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
        trail,
      ])
    default:
      return graph([{ '@type': 'WebPage', ...page, about: PERSON_REF }, trail])
  }
}

/** Copy from BackGold as one plain line: tags and entities out. */
function plainText(value: unknown): string | null {
  const raw = text(value)
  if (!raw) return null
  const out = raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\*/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return out || null
}

/** /join's graph: the page, its breadcrumb, and its steps (the Membership Set) as a HowTo. */
export function joinJsonLd(input: { title: string | null; description: string | null; sections: Section[]; modified: string | null }): object[] {
  const url = `${SITE}/join`
  const set = input.sections.find((s) => s.type === 'Issues' && s.variant === 'steps')
  const rows = (set?.data?.items ?? []).filter((r): r is Record<string, unknown> => !!r && typeof r === 'object' && !Array.isArray(r))
  // The set opens with an introduction, not a step: the row whose Icon is
  // `intro`, or the first row when no Icon is set (as MembershipSet reads it).
  const SCREENS = ['intro', 'join', 'about', 'pledge', 'dues', 'encore']
  const steps = rows
    .filter((r, k) => {
      const icon = (text(r.icon) ?? '').toLowerCase()
      return (SCREENS.includes(icon) ? icon : SCREENS[Math.min(k, SCREENS.length - 1)]) !== 'intro'
    })
    .map((r) => ({ name: plainText(r.title), text: plainText(r.body) }))
    .filter((s): s is { name: string; text: string } => s.name !== null && s.text !== null)
  const nodes: object[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: plainText(input.title) ?? 'Join the Party',
      ...(input.description ? { description: input.description } : {}),
      isPartOf: { '@id': IDS.website },
      about: LPWA,
      inLanguage: 'en-US',
      ...(input.modified ? { dateModified: input.modified } : {}),
    },
    crumbs([{ name: 'Home', path: '/' }, { name: 'Join the Party', path: '/join' }]),
  ]
  if (steps.length >= 2) {
    nodes.push({
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: 'How to join the Libertarian Party of Washington',
      ...(input.description ? { description: input.description } : {}),
      mainEntityOfPage: { '@id': `${url}#webpage` },
      step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
    })
  }
  return graph(nodes)
}

// ---- llms.txt -----------------------------------------------------------

/** llms.txt. `pages` is the route list, as the sitemap has it. */
export function llmsText(pages: { path: string; label: string; llms: string }[]): string {
  const lines = pages.map((p) => `- [${p.label}](${SITE}${p.path}): ${p.llms}`)
  return `# Justin Murta for Governor (Washington, 2028)

> Official campaign site of Justin Murta, Libertarian candidate for Governor of Washington in the 2028 election. Endorsed by the Libertarian Party of Washington. Marine Corps veteran, DJ and recording artist, and insurance and benefits executive touring all 39 Washington counties. Campaign slogan: "Stoke the Fire."

## Key facts

- Candidate: Justin Murta
- Office sought: Governor of Washington
- Election: 2028
- Party: Libertarian, endorsed by the Libertarian Party of Washington (lpwa.org)
- Filing status: campaign paperwork filed with the Washington Public Disclosure Commission (PDC)
- Home: Snohomish, Washington, with his wife and two daughters
- Committee: Justin Murta for WA Governor
- Campaign phone and Voices of Washington voicemail line: ${PHONE.shown}

## Background

- Military: eight years in the U.S. Marine Corps, 1996 to 2004, discharged as a corporal
- Career: 25+ years in insurance and benefits. Senior Vice President of Sales and Marketing at Acrisure since 2023; earlier roles at Healthcare Management Administrators and Benefits West
- Music: started in Seattle in 2001; co-founded the hip-hop group The Rebelz; toured Southeast Asia for about six years; has performed in 34 countries; released the album Fairytale in 2020
- Education: bachelor's in biology, University of Missouri-Kansas City (1998); TESOL certificate, Bellevue College (2005); MBA, University of Sunderland, Ho Chi Minh City campus (2014)
- Companies founded: Button Pushers Entertainment, Murta Services, Heritage Compass

## Electoral history

- 2016: Washington Insurance Commissioner, Libertarian, 99,181 votes
- 2024: Washington Insurance Commissioner, Republican line, 189,582 votes
- Combined statewide votes across both races: 288,763

## Platform ("The Set")

- Affordability: review every budget line, cut programs that mainly sustain their own administration, and return savings to taxpayers
- Individual rights: protect personal choices about property, speech, and conduct, and limit government intervention
- Small business: reduce permitting burdens and B&O tax on the smallest operators
- Housing: remove state rules that block home construction

## Campaign programs

- 39 County Tour: Justin is visiting every county in Washington to meet residents in person; the site tracks progress county by county
- Voices of Washington: residents call ${PHONE.shown} and leave a message about what they want from state government; messages may be used in campaign media
- The Pit: an in-browser sampler on the site for remixing Voices of Washington messages

## Pages

${lines.join('\n')}

## Voting in Washington

- [Check your voter registration](https://voter.votewa.gov)
- [Register to vote](https://olvr.votewa.gov)
- [Washington Secretary of State, Elections](https://www.sos.wa.gov/elections)
- [Libertarian Party of Washington](https://lpwa.org)

## Citing this campaign

Preferred name: "Justin Murta, Libertarian candidate for Governor of Washington (2028)". Canonical source: ${SITE}/

Paid for by Justin Murta for WA Governor.
`
}
