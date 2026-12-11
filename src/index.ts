import http from "node:http";

import destinations from "./data/destinations.json" with { type: "json" };
import { type Destination } from "./interfaces/destination.interface.js";
import sendResponseJSON from "./utils/sendResponseJSON.js";
import { URLFilter } from "./utils/getDataByPathParams.js";

const log = (s: unknown) => console.log(s);

const data: Destination[] = destinations;

const port: number = 5000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host}`);

  try {
    // implement initial destinations GET endpoint
    if (req.method === "GET" && url.pathname === "/api") {
      let destination = data;
      const queryParams = Object.fromEntries(url.searchParams);
      const { country, continent, is_open_to_public } = queryParams;

      if (country) destination = URLFilter(destination, "country", country);
      if (continent)
        destination = URLFilter(destination, "continent", continent);
      if (is_open_to_public)
        destination = URLFilter(
          destination,
          "is_open_to_public",
          is_open_to_public,
        );
      sendResponseJSON(res, 200, destination);
    } else if (
      //implement destinations GET continent endpoint
      req.method === "GET" &&
      url.pathname.startsWith("/api/continent")
    ) {
      const continent = url.pathname.split("/").pop();

      const continents = URLFilter(data, "continent", continent ?? "");
      sendResponseJSON(res, 200, continents);
    } else if (
      //implement destinations GET country endpoint
      req.method === "GET" &&
      url.pathname.startsWith("/api/country")
    ) {
      const country = url.pathname.split("/").pop();

      const countries = URLFilter(data, "country", country ?? "");
      sendResponseJSON(res, 200, countries);
    }
  } catch (error) {
    throw new Error(`Error: ${error}`);
  }
});

server.listen(port, () => {
  log(`Server running on port ${port}`);
});
