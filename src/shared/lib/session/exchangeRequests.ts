const EXCHANGE_REQUESTS_STORAGE_KEY = "skillswap:exchange-requests";

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

export const readExchangeRequestedOfferIds = (): Set<string> => {
  if (typeof window === "undefined") {
    return new Set();
  }

  try {
    const rawValue = window.sessionStorage.getItem(
      EXCHANGE_REQUESTS_STORAGE_KEY,
    );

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

export const writeExchangeRequestedOfferIds = (
  offerIds: Iterable<string>,
): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(
      EXCHANGE_REQUESTS_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(offerIds))),
    );
  } catch {
    // Keep UI functional if storage is unavailable.
  }
};

export const clearExchangeRequestedOfferIds = (): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(EXCHANGE_REQUESTS_STORAGE_KEY);
  } catch {
    // Keep UI functional if storage is unavailable.
  }
};
