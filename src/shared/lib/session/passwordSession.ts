const SESSION_PASSWORDS_STORAGE_KEY = "skillswap:session-passwords";
const DEFAULT_PASSWORD = "12345";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const readPasswordsMap = (): Record<string, string> => {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const rawValue = window.sessionStorage.getItem(SESSION_PASSWORDS_STORAGE_KEY);

    if (!rawValue) {
      return {};
    }

    const parsedValue: unknown = JSON.parse(rawValue);

    if (!isRecord(parsedValue)) {
      return {};
    }

    return Object.entries(parsedValue).reduce<Record<string, string>>(
      (result, [key, value]) => {
        if (typeof value === "string") {
          result[key] = value;
        }

        return result;
      },
      {},
    );
  } catch {
    return {};
  }
};

const writePasswordsMap = (passwordsMap: Record<string, string>): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(
      SESSION_PASSWORDS_STORAGE_KEY,
      JSON.stringify(passwordsMap),
    );
  } catch {
    // Keep app functional when storage is unavailable.
  }
};

export const readSessionPasswordByUserId = (
  userId: string,
): string | undefined => readPasswordsMap()[userId];

export const writeSessionPasswordByUserId = (
  userId: string,
  password: string,
): void => {
  const passwordsMap = readPasswordsMap();

  passwordsMap[userId] = password;
  writePasswordsMap(passwordsMap);
};

export const getDefaultPassword = (): string => DEFAULT_PASSWORD;
