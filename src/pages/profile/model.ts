import type { User } from "@entities/user";
import type {
  ProfilePersonalDataErrors,
  ProfilePersonalDataValue,
} from "@features/profile-personal-data-form";
import type { OptionType } from "@shared/ui";

const EMAIL_REGEXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PROFILE_STORAGE_KEY_PREFIX = "skillswap-profile-personal-data";

type StoredProfilePersonalData = {
  email?: string;
  name?: string;
  birthDate?: string | null;
  gender?: string;
  city?: string;
  about?: string;
  avatarPreview?: string | null;
};

const isFutureDate = (value: Date): boolean => {
  const today = new Date();

  today.setHours(23, 59, 59, 999);

  return value.getTime() > today.getTime();
};

const normalizeCityValue = (
  value: string,
  cityOptions: OptionType[],
): string => {
  const normalizedValue = value.trim().toLowerCase();

  if (!normalizedValue) {
    return "";
  }

  const matchedOption = cityOptions.find(
    (option) =>
      String(option.value).toLowerCase() === normalizedValue ||
      option.label.trim().toLowerCase() === normalizedValue,
  );

  return matchedOption ? String(matchedOption.value) : "";
};

const toDateOrNull = (value?: string | null): Date | null => {
  if (!value) {
    return null;
  }

  const parsedDate = new Date(value);

  return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
};

export const getProfileStorageKey = (userId: string): string =>
  `${PROFILE_STORAGE_KEY_PREFIX}:${userId}`;

export const parseStoredProfilePersonalData = (
  value: string | null,
): StoredProfilePersonalData | null => {
  if (!value) {
    return null;
  }

  try {
    const parsedValue = JSON.parse(value) as StoredProfilePersonalData;

    return parsedValue && typeof parsedValue === "object" ? parsedValue : null;
  } catch {
    return null;
  }
};

export const createProfilePersonalDataValue = (
  user: User,
  cityOptions: OptionType[],
): ProfilePersonalDataValue => ({
  email: user.email ?? "",
  name: user.firstName ?? "",
  birthDate: null,
  gender: "",
  city: normalizeCityValue(user.city ?? "", cityOptions),
  about: "",
  avatarFile: null,
  avatarPreview: user.avatar || null,
});

export const mergeStoredProfilePersonalData = (
  baseValue: ProfilePersonalDataValue,
  storedValue: StoredProfilePersonalData | null,
  cityOptions: OptionType[],
): ProfilePersonalDataValue => {
  if (!storedValue) {
    return baseValue;
  }

  return {
    ...baseValue,
    email:
      typeof storedValue.email === "string"
        ? storedValue.email
        : baseValue.email,
    name:
      typeof storedValue.name === "string" ? storedValue.name : baseValue.name,
    birthDate: toDateOrNull(storedValue.birthDate) ?? baseValue.birthDate,
    gender:
      typeof storedValue.gender === "string"
        ? storedValue.gender
        : baseValue.gender,
    city:
      typeof storedValue.city === "string"
        ? normalizeCityValue(storedValue.city, cityOptions)
        : baseValue.city,
    about:
      typeof storedValue.about === "string"
        ? storedValue.about
        : baseValue.about,
    avatarFile: null,
    avatarPreview:
      typeof storedValue.avatarPreview === "string" ||
      storedValue.avatarPreview === null
        ? storedValue.avatarPreview
        : baseValue.avatarPreview,
  };
};

export const sanitizeProfilePersonalDataValue = (
  value: ProfilePersonalDataValue,
): ProfilePersonalDataValue => ({
  ...value,
  email: value.email.trim(),
  name: value.name.trim(),
  about: value.about.trim(),
});

export const serializeProfilePersonalData = (
  value: ProfilePersonalDataValue,
): string =>
  JSON.stringify({
    email: value.email,
    name: value.name,
    birthDate: value.birthDate ? value.birthDate.toISOString() : null,
    gender: value.gender,
    city: value.city,
    about: value.about,
    avatarPreview: value.avatarPreview,
  });

export const getCityLabelByValue = (
  value: string,
  cityOptions: OptionType[],
): string =>
  cityOptions.find((option) => String(option.value) === value)?.label ?? value;

export const areProfilePersonalDataEqual = (
  left: ProfilePersonalDataValue,
  right: ProfilePersonalDataValue,
): boolean =>
  left.email === right.email &&
  left.name === right.name &&
  left.gender === right.gender &&
  left.city === right.city &&
  left.about === right.about &&
  left.avatarPreview === right.avatarPreview &&
  (left.birthDate?.getTime() ?? null) === (right.birthDate?.getTime() ?? null);

export const validateProfilePersonalData = (
  value: ProfilePersonalDataValue,
): ProfilePersonalDataErrors => {
  const errors: ProfilePersonalDataErrors = {};

  if (!value.email.trim()) {
    errors.email = "Введите email";
  } else if (!EMAIL_REGEXP.test(value.email.trim())) {
    errors.email = "Введите корректный email";
  }

  if (!value.name.trim()) {
    errors.name = "Введите имя";
  }

  if (!value.birthDate) {
    errors.birthDate = "Выберите дату рождения";
  } else if (isFutureDate(value.birthDate)) {
    errors.birthDate = "Дата рождения не может быть в будущем";
  }

  if (!value.gender.trim()) {
    errors.gender = "Выберите пол";
  }

  if (!value.city.trim()) {
    errors.city = "Выберите город";
  }

  return errors;
};
