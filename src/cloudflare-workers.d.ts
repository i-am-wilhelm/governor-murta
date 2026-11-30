// The one export of the Workers runtime module the site reads
// (src/pages/donate/[...rest].ts reads GIVE_ORIGIN from it). Declared here
// so the site needs no Cloudflare types.
declare module 'cloudflare:workers' {
  export const env: Record<string, unknown>
}
