import data from "./categories.json";
import cities from "./city.json"

export function getSkills() {
  try {
    return data;
  } catch (error) {
    console.log(error);
  }
}

export function getCities() {
  try {
    return cities;
  } catch (error) {
    console.log(error);
  }
}