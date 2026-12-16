const port = Number(process.env.PORT) || 3000;
const DASHBOARD_TARGET = "http://127.0.0.1:8080";

const server = Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    const targetUrl = new URL(url.pathname + url.search, DASHBOARD_TARGET);

    const headers = new Headers(req.headers);
    // Preserve the original Host header so AGENT_ALLOWED_ORIGINS validation passes
    headers.set("Host", url.host);
    headers.set("X-Forwarded-Proto", url.protocol.replace(":", ""));

    return fetch(targetUrl.toString(), {
      method: req.method,
      headers,
      body: req.body,
      redirect: "manual",
    });
  },
});

console.log(`Server berjalan di port ${server.port}`);
