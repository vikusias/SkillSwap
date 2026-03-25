const PROFILE_STORAGE_KEY_PREFIX = "skillswap-profile-personal-data";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export const readProfileAboutByUserId = (
  userId: string,
): string | undefined => {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const rawValue = window.localStorage.getItem(
      `${PROFILE_STORAGE_KEY_PREFIX}:${userId}`,
    );

    if (!rawValue) {
      return undefined;
    }

    const parsedValue: unknown = JSON.parse(rawValue);

    if (!isRecord(parsedValue) || typeof parsedValue.about !== "string") {
      return undefined;
    }

    const normalizedAbout = parsedValue.about.trim();

    return normalizedAbout || undefined;
  } catch {
    return undefined;
  }
};
