// The whole site is static files in public/ (copied to dist/client at build time)
// and is served straight from there. Anything else (an old or mistyped link)
// goes back to the home page.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Send www. visitors to the bare domain so there is one canonical address.
    if (url.hostname.startsWith("www.")) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }

    const res = await env.ASSETS.fetch(request);
    if (res.status !== 404) return res;
    return Response.redirect(new URL("/", url).toString(), 302);
  },
};
