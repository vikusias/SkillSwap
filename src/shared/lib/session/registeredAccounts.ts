const SESSION_REGISTERED_ACCOUNTS_STORAGE_KEY =
  "skillswap:session-registered-accounts";

type RegisteredAccountsMap = Record<string, string>;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const readRegisteredAccountsMap = (): RegisteredAccountsMap => {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const rawValue = window.sessionStorage.getItem(
      SESSION_REGISTERED_ACCOUNTS_STORAGE_KEY,
    );

    if (!rawValue) {
      return {};
    }

    const parsedValue: unknown = JSON.parse(rawValue);

    if (!isRecord(parsedValue)) {
      return {};
    }

    return Object.entries(parsedValue).reduce<RegisteredAccountsMap>(
      (result, [email, userId]) => {
        if (typeof userId === "string" && email.trim()) {
          result[email] = userId;
        }

        return result;
      },
      {},
    );
  } catch {
    return {};
  }
};

const writeRegisteredAccountsMap = (
  registeredAccountsMap: RegisteredAccountsMap,
): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(
      SESSION_REGISTERED_ACCOUNTS_STORAGE_KEY,
      JSON.stringify(registeredAccountsMap),
    );
  } catch {
    // Keep app functional when storage is unavailable.
  }
};

export const writeSessionRegisteredAccount = (
  email: string,
  userId: string,
): void => {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !userId.trim()) {
    return;
  }

  const registeredAccountsMap = readRegisteredAccountsMap();

  registeredAccountsMap[normalizedEmail] = userId;
  writeRegisteredAccountsMap(registeredAccountsMap);
};

export const readSessionUserIdByEmail = (
  email: string,
): string | undefined => {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail) {
    return undefined;
  }

  return readRegisteredAccountsMap()[normalizedEmail];
};
