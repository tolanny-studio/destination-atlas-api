import http from "node:http";

import destinations from "./data/destinations.json" with { type: "json" };
import { type Destination } from "./interfaces/destination.interface.js";

const log = (s: unknown) => console.log(s);

const data: Destination[] = destinations;

const port: number = 5000;

const server = http.createServer((req, res) => {
  res.end("Hello Dearie!");
});

server.listen(port, () => {
  log(`AServer running on port ${port}`);
});
