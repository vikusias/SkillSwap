import type { RegistrationAccountStepValue } from "@features/registration-account-step";
import type { RegistrationProfileStepValue } from "@features/registration-profile-step";
import type { RegistrationSkillStepValue } from "@features/registration-skill-step";

const EMAIL_REGEXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ValidationErrors<Value> = Partial<Record<keyof Value, string>>;

export type RegistrationAccountErrors =
  ValidationErrors<RegistrationAccountStepValue>;

export type RegistrationProfileErrors = Pick<
  ValidationErrors<RegistrationProfileStepValue>,
  | "name"
  | "birthDate"
  | "gender"
  | "city"
  | "learnCategory"
  | "learnSubcategory"
>;

export type RegistrationSkillErrors = Pick<
  ValidationErrors<RegistrationSkillStepValue>,
  "skillName" | "teachCategory" | "teachSubcategory" | "description"
>;

export type RegistrationSubmissionPayload = {
  account: RegistrationAccountStepValue;
  profile: {
    name: string;
    birthDate: string | null;
    gender: string;
    city: string;
    learnCategory: string[];
    learnSubcategory: string[];
    avatarFile: File | null;
  };
  skill: RegistrationSkillStepValue;
};

const isBlank = (value: string): boolean => value.trim().length === 0;

const isFutureDate = (value: Date): boolean => {
  const today = new Date();

  today.setHours(23, 59, 59, 999);

  return value.getTime() > today.getTime();
};

export const validateAccountStep = (
  value: RegistrationAccountStepValue,
): RegistrationAccountErrors => {
  const errors: RegistrationAccountErrors = {};

  if (isBlank(value.email)) {
    errors.email = "Введите email";
  } else if (!EMAIL_REGEXP.test(value.email.trim())) {
    errors.email = "Введите корректный email";
  }

  if (isBlank(value.password)) {
    errors.password = "Введите пароль";
  } else if (value.password.length < 8) {
    errors.password = "Пароль должен содержать не менее 8 знаков";
  }

  return errors;
};

export const validateProfileStep = (
  value: RegistrationProfileStepValue,
): RegistrationProfileErrors => {
  const errors: RegistrationProfileErrors = {};

  if (isBlank(value.name)) {
    errors.name = "Введите имя";
  }

  if (!value.birthDate) {
    errors.birthDate = "Выберите дату рождения";
  } else if (isFutureDate(value.birthDate)) {
    errors.birthDate = "Дата рождения не может быть в будущем";
  }

  if (isBlank(value.gender)) {
    errors.gender = "Выберите пол";
  }

  if (isBlank(value.city)) {
    errors.city = "Выберите город";
  }

  if (value.learnCategory.length === 0) {
    errors.learnCategory = "Выберите хотя бы одну категорию";
  }

  if (value.learnSubcategory.length === 0) {
    errors.learnSubcategory = "Выберите хотя бы одну подкатегорию";
  }

  return errors;
};

export const validateSkillStep = (
  value: RegistrationSkillStepValue,
): RegistrationSkillErrors => {
  const errors: RegistrationSkillErrors = {};

  if (isBlank(value.skillName)) {
    errors.skillName = "Введите название навыка";
  }

  if (isBlank(value.teachCategory)) {
    errors.teachCategory = "Выберите категорию навыка";
  }

  if (isBlank(value.teachSubcategory)) {
    errors.teachSubcategory = "Выберите подкатегорию навыка";
  }

  if (isBlank(value.description)) {
    errors.description = "Добавьте описание навыка";
  }

  return errors;
};

export const hasValidationErrors = <Errors extends Record<string, string>>(
  errors: Partial<Errors>,
): boolean => Object.keys(errors).length > 0;

export const buildRegistrationSubmissionPayload = ({
  account,
  profile,
  skill,
}: {
  account: RegistrationAccountStepValue;
  profile: RegistrationProfileStepValue;
  skill: RegistrationSkillStepValue;
}): RegistrationSubmissionPayload => ({
  account: {
    email: account.email.trim(),
    password: account.password,
  },
  profile: {
    name: profile.name.trim(),
    birthDate: profile.birthDate ? profile.birthDate.toISOString() : null,
    gender: profile.gender,
    city: profile.city,
    learnCategory: profile.learnCategory,
    learnSubcategory: profile.learnSubcategory,
    avatarFile: profile.avatarFile,
  },
  skill: {
    skillName: skill.skillName.trim(),
    teachCategory: skill.teachCategory,
    teachSubcategory: skill.teachSubcategory,
    description: skill.description.trim(),
    files: skill.files,
  },
});
