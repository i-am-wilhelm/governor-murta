# Murta for Governor

Campaign site for Justin Murta, Libertarian for Governor of Washington, 2028.
It is a **BackGold custom site**. The code in this repository is the design:
the festival stage, the house lights, the county tour, the Pit sampler. The
words, photos, counties, menus, forms and donations live in BackGold, in the
**Justin Murta for WA Governor** organization. An edit there shows on
governormurta.com within about a minute, with no deploy.

It is built on the [BackGold starter](https://github.com/BackGoldHQ/backgold-starter)
(Astro on Cloudflare Workers, with `@backgold/astro` and `@backgold/content`)
and deployed to BackGold hosting with the `backgold` CLI.

`CONTENT-PLAN.md` lists everything to enter in BackGold, with every word from
the old one-page site.

## What's where

| Path | What it is |
| --- | --- |
| `src/pages/[...path].astro` | Every address: BackGold says what each one is (a page, an entry, a list) |
| `src/pages/donate/[...rest].ts` | `/donate` forwards to BackGold's donate page at `GIVE_ORIGIN` |
| `src/layouts/Site.astro` | The nav, the footer, the playhead, party mode's layers |
| `src/components/sections/` | One component per section layout (table below) |
| `src/components/murta/` | Pieces they share: the track head, gold headlines, the Pit's markup |
| `src/lib/murta.ts` | The details entry, the counties, and the conventions below |
| `src/styles/murta.css` | The whole look. `site.css` is the starter's, under it |
| `public/stage.js` | The motion: the stage's lights, scramble, spectrum, county tour, party mode |
| `public/pit.js` | The Pit: the sampler's engine, with four CC0 demo samples |
| `public/join.js` | The /join page's scrolling membership set |
| `public/images/` | The old site's photos and share card, kept for uploading to BackGold |
| `template.json` | The layouts BackGold's page editor offers for this site |

## The layouts, for whoever edits pages in BackGold

BackGold names the layouts, and this site decides what each one looks like.
The page editor offers only these (`template.json`).

| Section · Layout | On this site |
| --- | --- |
| Hero · **Cover** | The stage. A rig flashing over a drawn Capitol goes gold as you scroll, the headline scrambles in, and the portrait, figures and social row lock in. The lip under it opens the Pit |
| Hero · **Statement** | A big headline over a gold floor glow, as on /join |
| Hero · Centered | A plain hero |
| Quote strip · **Ticker** | The LED marquee: each quote in gold, its attribution as the tag |
| About · **Letter** | Opens a track: the TRK line, the heading, the body as the big lead |
| About · **Books** | The Record: the Credentials as a timeline, the Quote as the pull quote |
| Issues · **Rows** | The bio trio: cut-corner cards with a gold bar on top |
| Issues · **Cards** | The Set: planks in a ruled two-by-two grid |
| Issues · **Drawer** | Voices of Washington: the hotline (Icon `phone`) and the Pit (Icon `pads`) |
| Issues · **Numbered** | Get on the Stage: numbered step panels |
| Issues · **Steps** | /join's scrolling set beside the drawn deck (Icon picks the screen: `intro`, `join`, `about`, `pledge`, `dues`, `encore`) |
| Stat cards · **Wall** | The black figure chips |
| Stat cards · **Row** | Gold-edged tiles in a row |
| Portfolio · **Strip** | On Stage: tall photo frames with captions. Client label heads the Utility menu as social chips |
| Map · **Directory** | The 39 County Tour, from the Counties type |
| Call to action · **Banner** | The drop: a centered finale, its first button big and pulsing |
| Form, Donate | BackGold's own frames, drawn by BackGold |

### Conventions

- **`*gold*`**: words between asterisks in a headline are drawn in gold
  (`Stoke the *Fire.*`).
- **Track kickers**: `TRK 01 · 03:39` puts the number on the left and the
  duration on the right.
- **Links as buttons**: in a step's text, a paragraph that holds only links
  is drawn as buttons.
- **Bands**: Plain is black, Panel and Tint are near-black, Contrast is
  black with gold rules, and Wash is the white "liner notes" ground.
  Sections next to each other on the same band close up into one track.

### Section addresses

The menus link to `/#about`, `/#tour` and the rest, as the old site did, so
shared links still work. Each address goes to a section by its type and
layout (`src/lib/murta.ts`, `ANCHORS`), so renaming a heading moves nothing:

| Address | Section |
| --- | --- |
| `#top` | Hero · Cover |
| `#about` | About · Letter |
| `#stage` | Portfolio · Strip |
| `#tour` | Map · Directory |
| `#set` | Issues · Cards (home) or Issues · Steps (/join) |
| `#voices` | Issues · Drawer |
| `#join` | Issues · Numbered |
| `#crew` | the Form section (set by `public/stage.js`) |
| `#donate` | the Donate section (set by `public/stage.js`) |
| `#drop` | Call to action · Banner |

### Two content types

- **Site details** (`site_details`, one entry): the nav's short name, mark
  and tagline, the email and hotline, the footer blurb, the hero's three
  figures, the tour's lead, and the footer's liner notes.
- **Counties** (`counties`): one entry per county, Status `Played` or
  `Up next`. Marking a county played moves the counter and lights its
  diamond.

## Topic pages, the sitemap and llms.txt

Four of the home page's sections also have a page of their own, so search
and answer engines have an address to send people to, and there is a
questions page:

| Address | What it draws |
| --- | --- |
| `/about` | About · Letter, the bio trio, the figures and The Record |
| `/platform` | The Set |
| `/tour` | The 39 County Tour |
| `/voices` | Voices of Washington and the Pit |
| `/faq` | The questions in `src/lib/campaign.ts` |

Each one reads the **home page's own sections from BackGold** on every
request and draws them with the same components, under a heading and a short
introduction kept in `src/lib/campaign.ts`. So the words are still edited in
one place: change the section on the home page in BackGold and both
addresses change. The introductions, the questions, llms.txt and the JSON-LD
are the only copy kept in code. They repeat facts already on the site; add
nothing there the campaign has not published.

`TOPICS` in `src/lib/campaign.ts` is the route list. From it come:

- the pages (`src/pages/about.astro` and the rest, one line each, drawn by
  `src/components/murta/TopicPage.astro`);
- `/sitemap.xml` (`src/pages/sitemap.xml.ts`): BackGold's pages with the date
  each last changed there, and the topic pages with the later of their last
  commit and the home page's last change;
- `/llms.txt` (`src/pages/llms.txt.ts`), whose Pages list is the same list;
- the menus: a link to `/#about`, `/#set`, `/#tour` or `/#voices` is drawn as
  a link to the page (`routed`), and the footer gains a link to any topic
  page the footer menu does not reach (`withTopics`). The sections keep
  their addresses, so shared links still land. Point the menus at the pages
  in BackGold and that code changes nothing;
- the "Read Justin's full story" links under the home page's sections.

`/robots.txt` is `src/pages/robots.txt.ts`. These three take the place of
`@backgold/astro`'s own (turned off in `astro.config.mjs`), which know
BackGold's pages only.

Do not make a BackGold page with one of those slugs: the code's page wins.
`/donate` is not a page and is in neither list: it forwards to BackGold's
donate page (BackGold's receipts and QR codes link to it).

JSON-LD: the home page carries the whole graph (the site, the candidate, the
committee, the party); every other page names those by `@id`. The
candidate's and the committee's profile links are read from the Utility menu
and the site's social links, so they follow BackGold.

The footer's **Websites by Wilhelm** signature is in `src/layouts/Site.astro`,
with its addresses in `src/lib/campaign.ts` (`DESIGNER`).

## Work on it locally

Needs Node 22.12 or later.

On your machine the site reads BackGold with the site's **publishable key**.
Ask for it (Sites → the site → Developer). Put it in `.dev.vars`, which git
ignores:

```
BACKGOLD_SITE_KEY=bg_site_pk_…
BACKGOLD_API_ORIGIN=https://api.backgold.com
```

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # 0 errors
npm run build      # writes dist/server/wrangler.json, which the CLI reads
```

On BackGold hosting the site needs no key: BackGold sets every `BACKGOLD_*`
value itself.

### Lockfile

There is no `package-lock.json` yet. Make one in an empty directory holding
only `package.json` (`npm install --package-lock-only`), commit it, then
switch the workflow to `npm ci` (see the note at the top of
`.github/workflows/deploy.yml`).

## Deploying

`.github/workflows/deploy.yml` checks and builds every push. With the
repository secret `BACKGOLD_DEPLOY_TOKEN` set:

- a **pull request** deploys a preview named `pr-<number>`. Run
  `npx backgold previews` to get its address;
- a **push to `main`** deploys and makes it live on governormurta.com.

The workflow runs `backgold link` itself, so `backgold.json` need not be
committed. To make the token: BackGold → Sites → the site → Developer →
**Make a token** (starts with `bg_deploy_`, shown once).

By hand:

```bash
export BACKGOLD_DEPLOY_TOKEN=bg_deploy_...
npx backgold link
npm run build
npx backgold deploy --no-build --preview first   # look at it first
npx backgold deploy --no-build --promote         # make it live
npx backgold rollback                            # the previous deploy, live again
```

## Settings

| Name | Where | What |
| --- | --- | --- |
| `SITE_URL` | `wrangler.jsonc` vars | The public address, `https://governormurta.com` |
| `GIVE_ORIGIN` | `wrangler.jsonc` vars | Where `/donate` forwards, `https://give.governormurta.com` |

BackGold keeps `/api`, `/privacy`, `/sms-terms`, `/health`, `/ingest`,
`/webhooks` and `/.well-known` for itself on every site it hosts. Do not add
routes there. No cookie reaches the site's server code, so nothing the server
draws can depend on one. Party mode and the pinned county are kept in the
visitor's browser (`localStorage`), which still works.
