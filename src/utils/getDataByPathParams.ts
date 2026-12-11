
import { type Destination } from "../interfaces/destination.interface.js";

export const URLFilter = (
  destinations: Destination[],
  destinationKey: keyof Destination,
  value: string,
): Destination[] => {
  return destinations.filter((destination) => {
    const destinationValue = destination[destinationKey];

    // Compare string values without considering letter case.
    if (typeof destinationValue === "string") {
      return destinationValue.toLowerCase() === value.toLowerCase();
    }

    // Convert boolean values to strings before comparing.
    if (typeof destinationValue === "boolean") {
      return String(destinationValue) === value.toLowerCase();
    }

    // Exclude unsupported property types.
    return false;
  });
};
