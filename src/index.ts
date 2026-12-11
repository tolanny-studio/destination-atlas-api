import http from "node:http";

import destinations from "./data/destinations.json" with { type: "json" };
import { type Destination } from "./interfaces/destination.interface.js";

const log = (s: unknown) => console.log(s);

const data: Destination[] = destinations;

const port: number = 5000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  const url = new URL(req.url ?? "/", `http://${req.headers.host}`);

  try {
    // implement initial destinations GET endpoint
    if (req.method === "GET" && url.pathname === "/api") {
      res.statusCode = 200;
      res.end(JSON.stringify(data));
    } else if (
      //implement destinations GET continent endpoint
      req.method === "GET" &&
      url.pathname.startsWith("/api/continent")
    ) {
      log(url.pathname);
      const continent = url.pathname.split("/").pop();

      const continents = data.filter((c) => {
        return c.continent.toLowerCase() === continent?.toLowerCase();
      });
      res.setHeader("Content-Type", "application/json");
      res.statusCode = 200;
      res.end(JSON.stringify(continents));
    }
  } catch (error) {
    throw new Error(`Error: ${error}`);
  }
});

server.listen(port, () => {
  log(`Server running on port ${port}`);
});
