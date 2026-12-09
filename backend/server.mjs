import { createServer } from "node:http";
import { durations, levels, phases, tracks } from "./catalog.mjs";

const catalog = JSON.stringify({ tracks, durations, levels, phases });
const server = createServer((request, response) => {
  const path = request.url.split("?")[0];
  const headers = { "Content-Type": "application/json; charset=utf-8" };
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { ...headers, Allow: "GET, HEAD" });
    response.end(JSON.stringify({ error: "Method not allowed" }));
  } else if (path === "/health" || path === "/api/catalog") {
    response.writeHead(200, headers);
    response.end(path === "/health" ? '{"status":"ok"}' : catalog);
  } else {
    response.writeHead(404, headers);
    response.end(JSON.stringify({ error: "Endpoint not found" }));
  }
});

const port = Number(process.env.PORT ?? 4000);
server.listen(port, "0.0.0.0", () => {
  console.log(`SkillSaathi API listening on port ${server.address().port}`);
});
