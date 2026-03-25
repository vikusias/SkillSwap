import { type Filters } from "@widgets/filter-sidebar/FilterSidebar";

import {
  matchesCatalogEntry,
  normalizeCatalogSearchValue,
  type CatalogEntryForFiltering,
} from "./model";

const DEFAULT_FILTERS: Filters = {
  mode: "all",
  gender: null,
  city: [],
  skillIds: [],
};

const BASE_ENTRY: CatalogEntryForFiltering = {
  city: "Москва",
  gender: "Женский",
  teachSkillId: "english",
  learningSkillIds: ["time-management", "mindfulness"],
  searchIndex: "мария москва английский язык тайм менеджмент",
};

describe("catalog filters model", () => {
  test("normalizes search value", () => {
    expect(normalizeCatalogSearchValue("  АнГЛИЙСКИЙ  ")).toBe("английский");
  });

  test("matches entry with empty filters", () => {
    expect(
      matchesCatalogEntry(BASE_ENTRY, DEFAULT_FILTERS, ""),
    ).toBeTruthy();
  });

  test("filters entry by gender and city", () => {
    const filters: Filters = {
      ...DEFAULT_FILTERS,
      gender: "Женский",
      city: ["Москва"],
    };

    expect(matchesCatalogEntry(BASE_ENTRY, filters, "")).toBeTruthy();

    expect(
      matchesCatalogEntry(
        BASE_ENTRY,
        {
          ...filters,
          gender: "Мужской",
        },
        "",
      ),
    ).toBeFalsy();

    expect(
      matchesCatalogEntry(
        BASE_ENTRY,
        {
          ...filters,
          city: ["Санкт-Петербург"],
        },
        "",
      ),
    ).toBeFalsy();
  });

  test("filters entry by text query", () => {
    expect(
      matchesCatalogEntry(BASE_ENTRY, DEFAULT_FILTERS, "английский"),
    ).toBeTruthy();

    expect(
      matchesCatalogEntry(BASE_ENTRY, DEFAULT_FILTERS, "йога"),
    ).toBeFalsy();
  });

  test("filters by skill for all mode", () => {
    const filters: Filters = {
      ...DEFAULT_FILTERS,
      mode: "all",
      skillIds: ["english"],
    };

    expect(matchesCatalogEntry(BASE_ENTRY, filters, "")).toBeTruthy();

    expect(
      matchesCatalogEntry(
        BASE_ENTRY,
        {
          ...filters,
          skillIds: ["photography"],
        },
        "",
      ),
    ).toBeFalsy();
  });

  test("filters by skill for canTeach mode", () => {
    const filters: Filters = {
      ...DEFAULT_FILTERS,
      mode: "canTeach",
      skillIds: ["english"],
    };

    expect(matchesCatalogEntry(BASE_ENTRY, filters, "")).toBeTruthy();

    expect(
      matchesCatalogEntry(
        BASE_ENTRY,
        {
          ...filters,
          skillIds: ["mindfulness"],
        },
        "",
      ),
    ).toBeFalsy();
  });

  test("filters by skill for wantToLearn mode", () => {
    const filters: Filters = {
      ...DEFAULT_FILTERS,
      mode: "wantToLearn",
      skillIds: ["mindfulness"],
    };

    expect(matchesCatalogEntry(BASE_ENTRY, filters, "")).toBeTruthy();

    expect(
      matchesCatalogEntry(
        BASE_ENTRY,
        {
          ...filters,
          skillIds: ["english"],
        },
        "",
      ),
    ).toBeFalsy();
  });
});
