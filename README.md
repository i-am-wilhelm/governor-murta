# Murta for Governor

Campaign site for Justin Murta, Libertarian for Governor of Washington, 2028.
Hosted on BackGold.

## What's here

| Path | What it is |
| --- | --- |
| `public/index.html` | The whole page: markup, styles, the Pit sampler and its sounds |
| `public/images/` | Photos and the 1200×630 share card used by Facebook, X, iMessage, etc. |
| `public/_headers` | Caching and security headers |
| `public/robots.txt`, `public/sitemap.xml` | For search engines |
| `worker/` | Tiny Worker that serves the files and sends unknown links to the home page |
| `scripts/build.mjs` | Copies everything into `dist/` and fills in the site address |
| `.github/workflows/deploy.yml` | Deploys to BackGold on every push to `main` |

## Work on it locally

Needs Node 22.12 or later.

```bash
npm install
npm run build
npm run preview        # http://localhost:8788
```

Edit files in `public/`, never in `dist/` (it is rebuilt every time).

## Site address

The canonical link, share-card URLs, robots.txt and sitemap use `SITE_URL`,
which defaults to `https://governormurta.com`. If the site ends up on a different
address, set it when building (`SITE_URL=https://example.com npm run build`)
and in GitHub under **Settings → Secrets and variables → Actions → Variables**.

## Deploying

### Automatic (recommended)

1. In BackGold, switch to the **Justin Murta for WA Governor** organization, open
   **Sites**, choose the site, then **Developer**, and click **Make a token**.
   Copy it: it starts with `bg_deploy_` and is shown only once.
2. In GitHub, open this repo's **Settings → Secrets and variables → Actions** and add
   a repository secret named `BACKGOLD_DEPLOY_TOKEN` with that token.
3. Push to `main` (or run the workflow by hand from the **Actions** tab). The site
   builds and goes live. The workflow runs `backgold link` itself, so no
   `backgold.json` needs to be committed.

### By hand

```bash
npm install
npx backgold link                       # paste the token when it asks
export BACKGOLD_DEPLOY_TOKEN=bg_deploy_...
npm run deploy
```

On Windows PowerShell, set the token with
`$env:BACKGOLD_DEPLOY_TOKEN="bg_deploy_..."` instead of `export`.
