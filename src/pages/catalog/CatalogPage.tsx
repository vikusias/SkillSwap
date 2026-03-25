import { type UserCardData, type UserCardTag } from "@entities";
import { readExchangeRequestedOfferIds } from "@shared/lib/session/exchangeRequests";
import {
  readFavoriteOfferIds,
  writeFavoriteOfferIds,
} from "@shared/lib/session/favorites";
import { readProfileAboutByUserId } from "@shared/lib/profile/about";
import {
  getCityById,
  getAllOffers,
  getGenderById,
  getLatestOffers,
  getOffersBySectionId,
  getSkillSubcategoryById,
  getUserById,
  homeSections,
  type MockOffer,
} from "@shared/mocks";
import { useAppSelector } from "@shared/model";
import {
  ActiveFiltersBar,
  Loader,
  type ActiveFilter,
  Typography,
} from "@shared/ui";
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
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  matchesCatalogEntry,
  normalizeCatalogSearchValue,
} from "./model";
import styles from "./CatalogPage.module.css";

const HEADER_NAVIGATION_ITEMS = [{ label: "О проекте" }];
const MIN_CARDS_LOADING_DELAY_MS = 5000;
const MAX_CARDS_LOADING_DELAY_MS = 7000;
const CATALOG_INITIAL_LOAD_DONE_KEY = "skillswap:catalog-initial-load-done";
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

const isSupportedGender = (
  gender: string | undefined,
): gender is NonNullable<Filters["gender"]> =>
  gender === "Мужской" || gender === "Женский";

const createSearchIndex = (parts: Array<string | null | undefined>): string =>
  normalizeCatalogSearchValue(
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

const getCardsLoadingDelay = (): number =>
  Math.floor(
    Math.random() * (MAX_CARDS_LOADING_DELAY_MS - MIN_CARDS_LOADING_DELAY_MS + 1),
  ) + MIN_CARDS_LOADING_DELAY_MS;

const hasCatalogInitialLoadCompleted = (): boolean => {
  if (typeof window === "undefined") {
    return true;
  }

  try {
    return window.sessionStorage.getItem(CATALOG_INITIAL_LOAD_DONE_KEY) === "1";
  } catch {
    return false;
  }
};

const markCatalogInitialLoadCompleted = (): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(CATALOG_INITIAL_LOAD_DONE_KEY, "1");
  } catch {
    // Keep catalog rendering functional when storage is unavailable.
  }
};

const getSectionOffers = (sectionId: string): MockOffer[] => {
  switch (sectionId) {
    case "new":
      return getLatestOffers(6);
    case "recommended":
      return getAllOffers();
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
    about: readProfileAboutByUserId(user.id) ?? user.bio,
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
  exchangeRequestedOfferIds: Set<string>,
): CardsSectionItem => {
  const isLiked = likedState[entry.offerId] ?? entry.isInitiallyLiked;
  const likesOffset = isLiked === entry.isInitiallyLiked ? 0 : isLiked ? 1 : -1;

  return {
    user: {
      ...entry.card,
      likesCount: Math.max(entry.likesCount + likesOffset, 0),
    },
    isLiked,
    isExchangeRequested: exchangeRequestedOfferIds.has(entry.offerId),
  };
};

export const CatalogPage = () => {
  const navigate = useNavigate();
  const authData = useAppSelector((state) => state.user.authData);
  const [isCardsLoading, setIsCardsLoading] = useState(
    () => !hasCatalogInitialLoadCompleted(),
  );
  const [searchValue, setSearchValue] = useState("");
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [liked, setLiked] = useState<Record<string, boolean>>(() => {
    const initialFavorites = readFavoriteOfferIds();

    return Array.from(initialFavorites).reduce<Record<string, boolean>>(
      (result, offerId) => {
        result[offerId] = true;
        return result;
      },
      {},
    );
  });
  const [exchangeRequestedOfferIds] = useState<Set<string>>(() =>
    readExchangeRequestedOfferIds(),
  );
  const normalizedSearchValue = normalizeCatalogSearchValue(searchValue);
  const hasActiveSearch = Boolean(normalizedSearchValue);
  const hasActiveFilterValues =
    filters.mode !== DEFAULT_FILTERS.mode ||
    filters.gender !== DEFAULT_FILTERS.gender ||
    filters.city.length > 0 ||
    filters.skillIds.length > 0;
  const hasActiveCriteria = hasActiveSearch || hasActiveFilterValues;

  useEffect(() => {
    if (hasCatalogInitialLoadCompleted()) {
      setIsCardsLoading(false);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setIsCardsLoading(false);
      markCatalogInitialLoadCompleted();
    }, getCardsLoadingDelay());

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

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
      getAllOffers()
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
        .map((entry) =>
          getEntrySectionItem(entry, liked, exchangeRequestedOfferIds),
        ),
    [
      allEntries,
      exchangeRequestedOfferIds,
      filters,
      liked,
      normalizedSearchValue,
    ],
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
              getEntrySectionItem(entry, liked, exchangeRequestedOfferIds),
            ),
            showActionButton: index !== catalogSections.length - 1,
          })),
    [
      catalogSections,
      exchangeRequestedOfferIds,
      hasActiveCriteria,
      liked,
      matchingItems,
    ],
  );

  const handleLikeToggle = (offerId: string | number, nextLiked: boolean) => {
    const resolvedOfferId = String(offerId);

    setLiked((previousState) => {
      const nextState = { ...previousState };

      if (nextLiked) {
        nextState[resolvedOfferId] = true;
      } else {
        delete nextState[resolvedOfferId];
      }

      return nextState;
    });

    const favoriteOfferIds = readFavoriteOfferIds();

    if (nextLiked) {
      favoriteOfferIds.add(resolvedOfferId);
    } else {
      favoriteOfferIds.delete(resolvedOfferId);
    }

    writeFavoriteOfferIds(favoriteOfferIds);
  };

  return (
    <div className={styles.page}>
      <Header
        isAuth={Boolean(authData)}
        user={
          authData
            ? {
                name: authData.firstName,
                avatar: authData.avatar,
              }
            : undefined
        }
        navigationItems={HEADER_NAVIGATION_ITEMS}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onFavoritesClick={() => navigate("/profile?tab=favorites")}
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

          {isCardsLoading ? (
            <div className={styles.cardsLoader}>
              <Loader size="lg" />
              <Typography as="p" variant="body1" color="secondary">
                Загружаем карточки...
              </Typography>
            </div>
          ) : (
            sections.map((section) => (
              <CardsSection
                key={section.title}
                title={section.title}
                items={section.items}
                onLikeToggle={handleLikeToggle}
                showActionButton={section.showActionButton}
                onDetailsClick={(id) => navigate(`/offers/${String(id)}`)}
              />
            ))
          )}
        </main>
      </div>
      <Footer className={styles.footer} />
    </div>
  );
};
