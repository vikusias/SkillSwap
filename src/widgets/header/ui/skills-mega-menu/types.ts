import type { IconName } from "@shared/ui";

export type SkillCategory = {
  id: string;
  title: string;
  icon: IconName;
  subcategories: string[];
};
