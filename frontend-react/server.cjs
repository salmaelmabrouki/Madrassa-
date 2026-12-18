const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT || 5173);
const usersPath = path.join(root, "data", "users.json");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

function resolveRequest(url) {
  const pathname = decodeURIComponent(new URL(url, `http://localhost:${port}`).pathname);

  if (pathname === "/" || pathname.startsWith("/dashboard/")) {
    return path.join(root, "static-index.html");
  }

  if (pathname.startsWith("/node_modules/")) {
    return path.join(root, pathname.slice(1));
  }

  if (pathname.startsWith("/src/")) {
    return path.join(root, pathname.slice(1));
  }

  return path.join(root, "public", pathname);
}

http
  .createServer((request, response) => {
    const requestUrl = new URL(request.url, `http://localhost:${port}`);

    if (request.method === "GET" && requestUrl.pathname === "/api/users") {
      const users = JSON.parse(fs.readFileSync(usersPath, "utf8"));
      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify(users.map(({ password, ...user }) => user)));
      return;
    }

    if (request.method === "POST" && requestUrl.pathname === "/api/login") {
      let body = "";

      request.on("data", (chunk) => {
        body += chunk;
      });

      request.on("end", () => {
        const payload = JSON.parse(body || "{}");
        const identifier = String(payload.email || "").trim().toLowerCase();
        const password = String(payload.password || "");
        const users = JSON.parse(fs.readFileSync(usersPath, "utf8"));
        const user = users.find((item) => {
          return (item.email.toLowerCase() === identifier || item.role === identifier) && item.password === password;
        });

        if (!user) {
          response.writeHead(401, { "Content-Type": "application/json" });
          response.end(JSON.stringify({ message: "Invalid email or password." }));
          return;
        }

        const { password: _password, ...safeUser } = user;
        response.writeHead(200, { "Content-Type": "application/json" });
        response.end(JSON.stringify({ user: safeUser, dashboard: `/dashboard/${user.role}` }));
      });

      return;
    }

    const filePath = resolveRequest(request.url);

    if (!filePath.startsWith(root)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        response.writeHead(404);
        response.end("Not found");
        return;
      }

      response.writeHead(200, {
        "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
      });
      response.end(content);
    });
  })
  .listen(port, () => {
    console.log(`Madrassa+ login page: http://localhost:${port}`);
  });
