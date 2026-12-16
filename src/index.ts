const port = Number(process.env.PORT) || 3000;
const TARGET = "http://127.0.0.1:8080";

const server = Bun.serve({
  port,
    async fetch(req) {
    const incoming = new URL(req.url);
    const targetUrl = new URL(incoming.pathname + incoming.search, TARGET);

    const headers = new Headers(req.headers);
    headers.set("host", targetUrl.host);

    return fetch(targetUrl, {
      method: req.method,
      headers,
      body: req.method === "GET" || req.method === "HEAD" ? undefined : req.body,
      redirect: "manual",
    });
  },
});

console.log(`Server berjalan di port ${server.port}`);
