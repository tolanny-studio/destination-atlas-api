import { Destination } from "../interfaces/destination.interface.js";
export const URLFilter = (
  destinations: Destination[],
  destinationKey: keyof Destination,
  value: string,
) => {
  return destinations.filter((destination) => {
    const destinationValue = destination[destinationKey];

    if (typeof destinationValue === "string")
      return destinationValue.toLowerCase() === value.toLowerCase();

    if (typeof destinationValue === "boolean")
      return String(destinationValue) === value.toLowerCase();
  });
};
