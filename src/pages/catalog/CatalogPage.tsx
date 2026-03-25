import { type UserCardData, type UserCardTag } from "@entities";
import {
  getCityById,
  getGenderById,
  getLatestOffers,
  getOffersBySectionId,
  getSkillSubcategoryById,
  getUserById,
  homeSections,
  offers,
  type MockOffer,
} from "@shared/mocks";
import { ActiveFiltersBar, type ActiveFilter, Typography } from "@shared/ui";
import {
  CardsSection,
  type CardsSectionItem,
} from "@widgets/cards-section/CardsSection";
import {
  FilterSidebar,
  type Filters,
} from "@widgets/filter-sidebar/FilterSidebar";
import { Footer } from "@widgets/footer/Footer";
import Header from "@widgets/header/Header";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import styles from "./CatalogPage.module.css";

const HEADER_NAVIGATION_ITEMS = [{ label: "О проекте", href: "/profile" }];
const DEFAULT_FILTERS: Filters = {
  mode: "all",
  gender: null,
  city: [],
  skillIds: [],
};

type CatalogEntry = {
  offerId: string;
  city: string | null;
  gender: Filters["gender"];
  teachSkillId: string;
  learningSkillIds: string[];
  isInitiallyLiked: boolean;
  likesCount: number;
  searchIndex: string;
  card: UserCardData;
};

type CatalogSection = {
  title: string;
  entries: CatalogEntry[];
};

type RenderedSection = {
  title: string;
  items: CardsSectionItem[];
  showActionButton: boolean;
};

const normalizeSearchValue = (value: string): string =>
  value.trim().toLowerCase();

const isSupportedGender = (
  gender: string | undefined,
): gender is NonNullable<Filters["gender"]> =>
  gender === "Мужской" || gender === "Женский";

const createSearchIndex = (parts: Array<string | null | undefined>): string =>
  normalizeSearchValue(
    parts.filter((part): part is string => Boolean(part?.trim())).join(" "),
  );

const toSkillTag = (skillId: string): UserCardTag | null => {
  const skill = getSkillSubcategoryById(skillId);

  if (!skill) {
    return null;
  }

  return {
    id: skill.id,
    label: skill.title,
    color: skill.categoryTagColor,
  };
};

const getModeLabel = (mode: Filters["mode"]): string | null => {
  switch (mode) {
    case "wantToLearn":
      return "Хочу научиться";
    case "canTeach":
      return "Могу научить";
    case "all":
      return null;
  }
};

const getSectionOffers = (sectionId: string): MockOffer[] => {
  switch (sectionId) {
    case "new":
      return getLatestOffers(6);
    case "recommended":
      return offers;
    default:
      return getOffersBySectionId(sectionId);
  }
};

const mapOfferToCatalogEntry = (offer: MockOffer): CatalogEntry | null => {
  const user = getUserById(offer.authorId);

  if (!user) {
    return null;
  }

  const city = getCityById(user.cityId)?.title ?? null;
  const genderTitle = getGenderById(user.genderId)?.title;
  const teachSkill = toSkillTag(offer.subcategoryId) ?? {
    id: offer.subcategoryId,
    label: offer.title,
  };
  const learningSkills = user.learningSkillIds
    .map(toSkillTag)
    .filter((skill): skill is UserCardTag => Boolean(skill));

  const card: UserCardData = {
    id: offer.id,
    name: user.name,
    city: city ?? undefined,
    age: user.age,
    avatarSrc: user.avatarSrc,
    avatarAlt: `Аватар пользователя ${user.name}`,
    teachSkill,
    learningSkills,
    likesCount: offer.likesCount,
    about: user.bio,
  };

  return {
    offerId: offer.id,
    city,
    gender: isSupportedGender(genderTitle) ? genderTitle : null,
    teachSkillId: offer.subcategoryId,
    learningSkillIds: user.learningSkillIds,
    isInitiallyLiked: offer.isLiked,
    likesCount: offer.likesCount,
    searchIndex: createSearchIndex([
      user.name,
      city,
      offer.title,
      teachSkill.label,
      ...learningSkills.map((skill) => skill.label),
    ]),
    card,
  };
};

const getEntrySectionItem = (
  entry: CatalogEntry,
  likedState: Record<string, boolean>,
): CardsSectionItem => {
  const isLiked = likedState[entry.offerId] ?? entry.isInitiallyLiked;
  const likesOffset = isLiked === entry.isInitiallyLiked ? 0 : isLiked ? 1 : -1;

  return {
    user: {
      ...entry.card,
      likesCount: Math.max(entry.likesCount + likesOffset, 0),
    },
    isLiked,
  };
};

const matchesCatalogEntry = (
  entry: CatalogEntry,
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

export const CatalogPage = () => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const normalizedSearchValue = normalizeSearchValue(searchValue);
  const hasActiveSearch = Boolean(normalizedSearchValue);
  const hasActiveFilterValues =
    filters.mode !== DEFAULT_FILTERS.mode ||
    filters.gender !== DEFAULT_FILTERS.gender ||
    filters.city.length > 0 ||
    filters.skillIds.length > 0;
  const hasActiveCriteria = hasActiveSearch || hasActiveFilterValues;

  const resetFilters = () => setFilters(DEFAULT_FILTERS);
  const resetSearch = () => setSearchValue("");
  const resetAllCriteria = () => {
    resetSearch();
    resetFilters();
  };

  const catalogSections = useMemo<CatalogSection[]>(
    () =>
      homeSections.map((section) => ({
        title: section.title,
        entries: getSectionOffers(section.id)
          .map(mapOfferToCatalogEntry)
          .filter((entry): entry is CatalogEntry => Boolean(entry)),
      })),
    [],
  );

  const allEntries = useMemo<CatalogEntry[]>(
    () =>
      offers
        .map(mapOfferToCatalogEntry)
        .filter((entry): entry is CatalogEntry => Boolean(entry)),
    [],
  );

  const matchingItems = useMemo(
    () =>
      allEntries
        .filter((entry) =>
          matchesCatalogEntry(entry, filters, normalizedSearchValue),
        )
        .map((entry) => getEntrySectionItem(entry, liked)),
    [allEntries, filters, liked, normalizedSearchValue],
  );

  const activeFilters = useMemo<ActiveFilter[]>(() => {
    const filtersList: ActiveFilter[] = [];
    const modeLabel = getModeLabel(filters.mode);

    if (modeLabel) {
      filtersList.push({
        id: "mode",
        label: modeLabel,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            mode: DEFAULT_FILTERS.mode,
          })),
      });
    }

    if (hasActiveSearch) {
      filtersList.push({
        id: "search",
        label: searchValue.trim(),
        onRemove: resetSearch,
      });
    }

    filters.skillIds.forEach((skillId) => {
      const skill = getSkillSubcategoryById(skillId);

      if (!skill) {
        return;
      }

      filtersList.push({
        id: `skill-${skillId}`,
        label: skill.title,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            skillIds: prev.skillIds.filter(
              (currentId) => currentId !== skillId,
            ),
          })),
      });
    });

    if (filters.gender) {
      filtersList.push({
        id: "gender",
        label: filters.gender,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            gender: DEFAULT_FILTERS.gender,
          })),
      });
    }

    filters.city.forEach((city) => {
      filtersList.push({
        id: `city-${city}`,
        label: city,
        onRemove: () =>
          setFilters((prev) => ({
            ...prev,
            city: prev.city.filter((currentCity) => currentCity !== city),
          })),
      });
    });

    return filtersList;
  }, [filters, hasActiveSearch, searchValue]);

  const sections = useMemo<RenderedSection[]>(
    () =>
      hasActiveCriteria
        ? [
            {
              title: `Подходящие предложения: ${matchingItems.length}`,
              items: matchingItems,
              showActionButton: false,
            },
          ]
        : catalogSections.map((section, index) => ({
            title: section.title,
            items: section.entries.map((entry) =>
              getEntrySectionItem(entry, liked),
            ),
            showActionButton: index !== catalogSections.length - 1,
          })),
    [catalogSections, hasActiveCriteria, liked, matchingItems],
  );

  return (
    <div className={styles.page}>
      <Header
        navigationItems={HEADER_NAVIGATION_ITEMS}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onLoginClick={() => navigate("/login")}
        onRegisterClick={() => navigate("/register")}
      />

      <div className={styles.content}>
        <FilterSidebar
          filters={filters}
          onModeChange={(mode) => setFilters((prev) => ({ ...prev, mode }))}
          onGenderChange={(gender) =>
            setFilters((prev) => ({ ...prev, gender }))
          }
          onCityChange={(city) =>
            setFilters((prev) => ({
              ...prev,
              city: prev.city.includes(city)
                ? prev.city.filter((c) => c !== city)
                : [...prev.city, city],
            }))
          }
          onSkillToggle={(skillId) =>
            setFilters((prev) => ({
              ...prev,
              skillIds: prev.skillIds.includes(skillId)
                ? prev.skillIds.filter((s) => s !== skillId)
                : [...prev.skillIds, skillId],
            }))
          }
          onReset={resetFilters}
        />

        <main className={styles.sections}>
          {hasActiveCriteria && (
            <section className={styles.activeFiltersSection}>
              <div className={styles.activeFiltersHeader}>
                <div className={styles.activeFiltersSummary}>
                  <Typography as="h2" variant="h3" bold={true}>
                    {`Фильтры (${activeFilters.length})`}
                  </Typography>
                  <button
                    type="button"
                    className={styles.resetFiltersButton}
                    onClick={resetAllCriteria}
                  >
                    Сбросить
                  </button>
                </div>
                <ActiveFiltersBar activeFilters={activeFilters} />
              </div>
            </section>
          )}

          {sections.map((section) => (
            <CardsSection
              key={section.title}
              title={section.title}
              items={section.items}
              onLikeToggle={(id, next) =>
                setLiked((prev) => ({ ...prev, [String(id)]: next }))
              }
              showActionButton={section.showActionButton}
              onDetailsClick={(id) => navigate(`/offers/${String(id)}`)}
            />
          ))}
        </main>
      </div>
      <Footer className={styles.footer} />
    </div>
  );
};
