import gendersData from "./data/genders.json";
import type { MockGender } from "./types";

export const genders = gendersData as MockGender[];

export const gendersById = new Map(
  genders.map((gender) => [gender.id, gender] as const),
);

export const getGenderById = (genderId: string) => gendersById.get(genderId);
