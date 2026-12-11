import destinations from "./data/destinations.json" with { type: "json" };
import { type Destination } from "./interfaces/destination.interface.js";

const log = (s: unknown) => console.log(s);

const data: Destination[] = destinations;

