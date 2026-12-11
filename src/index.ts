
import http from "node:http";

import destinations from "./data/destinations.json" with { type: "json" };
import { type Destination } from "./interfaces/destination.interface.js";
import sendResponseJSON from "./utils/sendResponseJSON.js";
import { URLFilter } from "./utils/getDataByPathParams.js";

const log = (s: unknown) => console.log(s);

const data: Destination[] = destinations;

const port: number = 5000;

const server = http.createServer((req, res) => {
  // Convert the incoming request URL into a URL object.
  const url = new URL(
    req.url ?? "/",
    `http://${req.headers.host ?? "localhost"}`,
  );

  try {
    // GET /api
    // Retrieve all destinations, with optional query filters.
    if (req.method === "GET" && url.pathname === "/api") {
      let destination = data;

      // Convert query parameters into an ordinary JavaScript object.
      const queryParams = Object.fromEntries(url.searchParams);

      const { country, continent, is_open_to_public } = queryParams;

      // Apply filters only when the corresponding parameter is provided.
      if (country) {
        destination = URLFilter(destination, "country", country);
      }

      if (continent) {
        destination = URLFilter(destination, "continent", continent);
      }

      if (is_open_to_public) {
        destination = URLFilter(
          destination,
          "is_open_to_public",
          is_open_to_public,
        );
      }

      sendResponseJSON(res, 200, destination);
      return;
    }

    // GET /api/continent/:continent
    // Retrieve destinations belonging to a particular continent.
    const pathSegments = url.pathname.split("/");

    if (
      req.method === "GET" &&
      pathSegments[1] === "api" &&
      pathSegments[2] === "continent" &&
      pathSegments.length === 4
    ) {
      const continent = decodeURIComponent(pathSegments[3] ?? "");

      if (!continent) {
        sendResponseJSON(res, 400, {
          message: "Please provide a continent.",
        });
        return;
      }

      const continents = URLFilter(data, "continent", continent);

      sendResponseJSON(res, 200, continents);
      return;
    }

    // GET /api/country/:country
    // Retrieve destinations belonging to a particular country.
    if (
      req.method === "GET" &&
      pathSegments[1] === "api" &&
      pathSegments[2] === "country" &&
      pathSegments.length === 4
    ) {
      const country = decodeURIComponent(pathSegments[3] ?? "");

      if (!country) {
        sendResponseJSON(res, 400, {
          message: "Please provide a country.",
        });
        return;
      }

      const countries = URLFilter(data, "country", country);

      sendResponseJSON(res, 200, countries);
      return;
    }

    // If none of the routes above match, return a 404 response.
    sendResponseJSON(res, 404, {
      message: "Route not found.",
    });

  } catch (error) {
    // Log the actual error for debugging.
    console.error(error);

    // Send an error response instead of crashing the server.
    if (!res.writableEnded) {
      sendResponseJSON(res, 500, {
        message: "Internal server error.",
      });
    }
  }
});

server.listen(port, () => {
  log(`Server running on port ${port}`);
});
