const FAVORITE_OFFERS_STORAGE_KEY = "skillswap:favorite-offers";

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

export const readFavoriteOfferIds = (): Set<string> => {
  if (typeof window === "undefined") {
    return new Set();
  }

  try {
    const rawValue = window.sessionStorage.getItem(FAVORITE_OFFERS_STORAGE_KEY);

    if (!rawValue) {
      return new Set();
    }

    const parsedValue: unknown = JSON.parse(rawValue);

    if (!isStringArray(parsedValue)) {
      return new Set();
    }

    return new Set(parsedValue);
  } catch {
    return new Set();
  }
};

export const writeFavoriteOfferIds = (offerIds: Iterable<string>): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(
      FAVORITE_OFFERS_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(offerIds))),
    );
  } catch {
    // Keep app functional when storage is unavailable.
  }
};

export const clearFavoriteOfferIds = (): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(FAVORITE_OFFERS_STORAGE_KEY);
  } catch {
    // Keep app functional when storage is unavailable.
  }
};
