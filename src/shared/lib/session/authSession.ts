import type { User } from "@entities/user";

const SESSION_AUTH_USER_STORAGE_KEY = "skillswap:session-auth-user";
const LOCAL_AUTH_USER_STORAGE_KEY = "skillswap:auth-user";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const toFiniteNumber = (value: unknown): number | undefined => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsedNumber = Number(value);

    if (Number.isFinite(parsedNumber)) {
      return parsedNumber;
    }
  }

  return undefined;
};

const normalizeLearningSkill = (
  value: unknown,
): User["learningSkills"][number] | undefined => {
  if (!isRecord(value)) {
    return undefined;
  }

  if (
    typeof value.categoryId !== "string" ||
    typeof value.subCategoryId !== "string" ||
    typeof value.name !== "string"
  ) {
    return undefined;
  }

  return {
    categoryId: value.categoryId,
    subCategoryId: value.subCategoryId,
    name: value.name,
  };
};

const normalizeOfferingSkill = (
  value: unknown,
): User["offeringSkills"][number] | undefined => {
  if (!isRecord(value)) {
    return undefined;
  }

  if (
    typeof value.id !== "string" ||
    typeof value.name !== "string" ||
    typeof value.categoryId !== "string" ||
    typeof value.subCategoryId !== "string"
  ) {
    return undefined;
  }

  const normalizedSkill: User["offeringSkills"][number] = {
    id: value.id,
    name: value.name,
    categoryId: value.categoryId,
    subCategoryId: value.subCategoryId,
  };

  if (typeof value.description === "string") {
    normalizedSkill.description = value.description;
  }

  if (
    Array.isArray(value.gallery) &&
    value.gallery.every((galleryItem) => typeof galleryItem === "string")
  ) {
    normalizedSkill.gallery = value.gallery;
  }

  return normalizedSkill;
};

const normalizeSessionAuthUser = (value: unknown): User | undefined => {
  if (!isRecord(value)) {
    return undefined;
  }

  if (
    typeof value.id !== "string" ||
    typeof value.email !== "string" ||
    typeof value.firstName !== "string" ||
    typeof value.avatar !== "string" ||
    typeof value.city !== "string" ||
    !Array.isArray(value.learningSkills) ||
    !Array.isArray(value.offeringSkills)
  ) {
    return undefined;
  }

  const age = toFiniteNumber(value.age);
  const likes = toFiniteNumber(value.likes);

  if (age === undefined || likes === undefined) {
    return undefined;
  }

  const learningSkills = value.learningSkills
    .map(normalizeLearningSkill)
    .filter(
      (learningSkill): learningSkill is User["learningSkills"][number] =>
        Boolean(learningSkill),
    );
  const offeringSkills = value.offeringSkills
    .map(normalizeOfferingSkill)
    .filter(
      (offeringSkill): offeringSkill is User["offeringSkills"][number] =>
        Boolean(offeringSkill),
    );

  return {
    id: value.id,
    email: value.email,
    firstName: value.firstName,
    avatar: value.avatar,
    city: value.city,
    age,
    likes,
    learningSkills,
    offeringSkills,
  };
};

const createStorageSafeAuthUser = (user: User): User => ({
  ...user,
  // Большие data-url аватары могут переполнять storage и ломать восстановление сессии.
  avatar: user.avatar.startsWith("data:") ? "" : user.avatar,
  offeringSkills: user.offeringSkills.map((skill) => {
    const { gallery, ...skillWithoutGallery } = skill;

    return {
      ...skillWithoutGallery,
      ...(skill.description ? { description: skill.description } : {}),
    };
  }),
});

export const readSessionAuthUser = (): User | undefined => {
  if (typeof window === "undefined") {
    return undefined;
  }

  const storageCandidates = [
    window.sessionStorage.getItem(SESSION_AUTH_USER_STORAGE_KEY),
    window.localStorage.getItem(LOCAL_AUTH_USER_STORAGE_KEY),
  ];

  for (const rawValue of storageCandidates) {
    if (!rawValue) {
      continue;
    }

    try {
      const parsedValue: unknown = JSON.parse(rawValue);
      const normalizedUser = normalizeSessionAuthUser(parsedValue);

      if (normalizedUser) {
        return normalizedUser;
      }
    } catch {
      // Try next storage candidate.
    }
  }

  return undefined;
};

export const writeSessionAuthUser = (user: User): void => {
  if (typeof window === "undefined") {
    return;
  }

  const storageSafeUser = createStorageSafeAuthUser(user);
  const serializedUser = JSON.stringify(storageSafeUser);

  try {
    window.sessionStorage.setItem(
      SESSION_AUTH_USER_STORAGE_KEY,
      serializedUser,
    );
  } catch {
    // Keep app functional when sessionStorage is unavailable or full.
  }

  try {
    window.localStorage.setItem(LOCAL_AUTH_USER_STORAGE_KEY, serializedUser);
  } catch {
    // Keep app functional when localStorage is unavailable or full.
  }
};

export const clearSessionAuthUser = (): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(SESSION_AUTH_USER_STORAGE_KEY);
  } catch {
    // Keep app functional when sessionStorage is unavailable.
  }

  try {
    window.localStorage.removeItem(LOCAL_AUTH_USER_STORAGE_KEY);
  } catch {
    // Keep app functional when localStorage is unavailable.
  }
};
