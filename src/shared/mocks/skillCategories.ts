import skillCategoriesData from "./data/skill-categories.json";
import type { MockSkillCategory } from "./types";

export type SkillCategory = MockSkillCategory;

export const skillCategories = skillCategoriesData as SkillCategory[];

export const skillCategoriesById = new Map(
  skillCategories.map((category) => [category.id, category] as const),
);

export const skillSubcategories = skillCategories.flatMap((category) =>
  category.subcategories.map((subcategory) => ({
    ...subcategory,
    categoryId: category.id,
    categoryTitle: category.title,
    categoryTagColor: category.tagColor,
  })),
);

export const skillSubcategoriesById = new Map(
  skillSubcategories.map(
    (subcategory) => [subcategory.id, subcategory] as const,
  ),
);

export const getSkillCategoryById = (categoryId: string) =>
  skillCategoriesById.get(categoryId);

export const getSkillSubcategoryById = (subcategoryId: string) =>
  skillSubcategoriesById.get(subcategoryId);
