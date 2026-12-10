// Serves www.beseenprintandpromo.co.uk from Cloudflare.
// Sends the bare domain to www, then serves the site files.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "beseenprintandpromo.co.uk") {
      url.hostname = "www.beseenprintandpromo.co.uk";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
