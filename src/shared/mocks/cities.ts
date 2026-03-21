import citiesData from "./data/cities.json";
import type { MockCity } from "./types";

export const cities = citiesData as MockCity[];

export const citiesById = new Map(
  cities.map((city) => [city.id, city] as const),
);

export const getCityById = (cityId: string) => citiesById.get(cityId);
