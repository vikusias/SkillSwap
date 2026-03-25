import type { MockOffer, MockUser } from "@shared/mocks/types";

const SESSION_MARKETPLACE_STORAGE_KEY = "skillswap:session-marketplace-items";

export type SessionMarketplaceItem = {
  user: MockUser;
  offer: MockOffer;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

const isMockUser = (value: unknown): value is MockUser => {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.cityId === "string" &&
    typeof value.age === "number" &&
    typeof value.genderId === "string" &&
    typeof value.avatarSrc === "string" &&
    typeof value.bio === "string" &&
    isStringArray(value.learningSkillIds)
  );
};

const isMockOffer = (value: unknown): value is MockOffer => {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.authorId === "string" &&
    typeof value.title === "string" &&
    typeof value.categoryId === "string" &&
    typeof value.subcategoryId === "string" &&
    typeof value.createdAt === "string" &&
    typeof value.description === "string" &&
    isStringArray(value.gallery) &&
    typeof value.likesCount === "number" &&
    typeof value.isLiked === "boolean"
  );
};

const isSessionMarketplaceItem = (
  value: unknown,
): value is SessionMarketplaceItem => {
  if (!isRecord(value)) {
    return false;
  }

  return isMockUser(value.user) && isMockOffer(value.offer);
};

export const readSessionMarketplaceItems = (): SessionMarketplaceItem[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const rawValue = window.sessionStorage.getItem(
      SESSION_MARKETPLACE_STORAGE_KEY,
    );

    if (!rawValue) {
      return [];
    }

    const parsedValue: unknown = JSON.parse(rawValue);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter(isSessionMarketplaceItem);
  } catch {
    return [];
  }
};

export const appendSessionMarketplaceItem = (
  sessionItem: SessionMarketplaceItem,
): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const currentItems = readSessionMarketplaceItems();

    currentItems.push(sessionItem);

    window.sessionStorage.setItem(
      SESSION_MARKETPLACE_STORAGE_KEY,
      JSON.stringify(currentItems),
    );
  } catch {
    // Keep registration flow working even when storage is unavailable.
  }
};
