import type { Filters } from "@widgets/filter-sidebar/FilterSidebar";

export type CatalogEntryForFiltering = {
  city: string | null;
  gender: Filters["gender"];
  teachSkillId: string;
  learningSkillIds: string[];
  searchIndex: string;
};

export const normalizeCatalogSearchValue = (value: string): string =>
  value.trim().toLowerCase();

export const matchesCatalogEntry = (
  entry: CatalogEntryForFiltering,
  filters: Filters,
  searchQuery: string,
): boolean => {
  if (filters.gender && entry.gender !== filters.gender) {
    return false;
  }

  if (
    filters.city.length > 0 &&
    (!entry.city || !filters.city.includes(entry.city))
  ) {
    return false;
  }

  if (searchQuery && !entry.searchIndex.includes(searchQuery)) {
    return false;
  }

  if (filters.skillIds.length === 0) {
    return true;
  }

  switch (filters.mode) {
    case "wantToLearn":
      return filters.skillIds.some((skillId) =>
        entry.learningSkillIds.includes(skillId),
      );
    case "canTeach":
      return filters.skillIds.includes(entry.teachSkillId);
    case "all":
      return filters.skillIds.some(
        (skillId) =>
          entry.teachSkillId === skillId ||
          entry.learningSkillIds.includes(skillId),
      );
  }
};
