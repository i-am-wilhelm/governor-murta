// @ts-check
import { defineConfig } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import backgold from '@backgold/astro'
import { execFileSync } from 'node:child_process'

// When each topic page last changed: the date of the last commit to its
// files, for the sitemap's <lastmod> (src/lib/routes.ts). Never the build
// time. A build with no git history for a file (a new file not yet
// committed, a shallow clone) leaves the date out.
const TOPIC_FILES = ['src/lib/campaign.ts', 'src/components/murta/TopicPage.astro']
/** @param {...string} files */
function committed(...files) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    return out ? new Date(out).toISOString() : null
  } catch {
    return null
  }
}
const lastmod = Object.fromEntries(
  ['about', 'platform', 'tour', 'voices', 'faq']
    .map((key) => [`/${key}`, committed(`src/pages/${key}.astro`, ...TOPIC_FILES)])
    .filter(([, date]) => date !== null),
)

export default defineConfig({
  output: 'server',
  // Images come from BackGold already sized, and the site keeps no sessions,
  // so the Worker needs neither a Cloudflare Images binding nor a session KV
  // namespace. Turn either on here if you add a use for it.
  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,
  // The site writes its own sitemap.xml, robots.txt and llms.txt
  // (src/pages/), which know the topic pages kept in code as well as
  // BackGold's pages. The package still serves the feed.
  integrations: [backgold({ sitemap: false, robots: false, llms: false })],
  vite: { define: { __LASTMOD__: JSON.stringify(lastmod) } },
})
