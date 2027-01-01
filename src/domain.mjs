const paths = new Set([
  "/",
  "/index.html",
  "/wisdom.html",
  "/wisdom.js",
  "/font.css",
  "/RobotoMono.ttf",
  "/library.css",
  "/library.js",
  "/filters.js",
  "/halftone.svg",
  "/favicon.svg",
  "/favicon.png",
  "/apple-touch-icon.png",
  "/OFL.txt",
]);

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (!["GET", "HEAD"].includes(request.method))
      return new Response(null, {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    if (url.protocol === "http:" || !paths.has(url.pathname))
      return Response.redirect("https://slash-help.xyz/", 302);

    // Never send previous-site cookies, credentials or arbitrary query strings upstream.
    const source = new URL("https://maryannh.github.io/brain" + url.pathname);
    const version = url.searchParams.get("v");
    if (/^[a-f0-9]{12}$/.test(version || ""))
      source.searchParams.set("v", version);
    const response = await fetch(source, {
      method: request.method,
      redirect: "manual",
    });
    if (!response.ok)
      return new Response("Library temporarily unavailable", { status: 502 });
    const headers = new Headers({
      "Content-Type": response.headers.get("Content-Type"),
      "Cache-Control": source.search ? "public, max-age=600" : "no-cache",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy":
        "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",
    });
    return new Response(response.body, { headers });
  },
};
