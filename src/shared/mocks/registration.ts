import { cities } from "./cities";
import { genders } from "./genders";
import { skillCategories, skillSubcategories } from "./skillCategories";
import type { CategorizedSelectOption, SelectOption } from "./types";

export const genderOptions: SelectOption[] = genders.map((gender) => ({
  label: gender.title,
  value: gender.value,
}));

export const cityOptions: SelectOption[] = cities.map((city) => ({
  label: city.title,
  value: city.id,
}));

export const categoryOptions: SelectOption[] = skillCategories.map(
  (category) => ({
    label: category.title,
    value: category.id,
  }),
);

export const subcategoryOptions: CategorizedSelectOption[] =
  skillSubcategories.map((subcategory) => ({
    label: subcategory.title,
    value: subcategory.id,
    categoryId: subcategory.categoryId,
  }));
