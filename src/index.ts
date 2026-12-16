const port = Number(process.env.PORT) || 3000;

const server = Bun.serve({
  port,
  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/api/status") {
      return Response.json({
        status: "ok",
        runtime: "Bun",
        bunVersion: Bun.version,
        timestamp: new Date().toISOString(),
      });
    }

    return new Response("Halo! Aplikasi Bun berhasil berjalan di Hostinger.", {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  },
});

console.log(`Server berjalan di port ${server.port}`);