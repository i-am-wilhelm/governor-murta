// The whole site is static files in public/ (copied to dist/client at build time)
// and is served straight from there. Anything else (an old or mistyped link)
// goes back to the home page.

// BackGold builds the organization's donate links (this site's Give button,
// receipts, emailed asks, QR codes) as governormurta.com/donate. This site owns
// governormurta.com, so those links are forwarded to BackGold's donate page,
// which lives on its own address.
const GIVE_ORIGIN = "https://give.governormurta.com";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Send www. visitors to the bare domain so there is one canonical address.
    if (url.hostname.startsWith("www.")) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === "/donate" || url.pathname.startsWith("/donate/")) {
      const rest = url.pathname.slice("/donate".length) || "/";
      return Response.redirect(GIVE_ORIGIN + rest + url.search, 302);
    }

    const res = await env.ASSETS.fetch(request);
    if (res.status !== 404) return res;
    return Response.redirect(new URL("/", url).toString(), 302);
  },
};
