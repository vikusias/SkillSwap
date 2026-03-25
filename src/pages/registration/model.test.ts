import type { RegistrationAccountStepValue } from "@features/registration-account-step";
import type { RegistrationProfileStepValue } from "@features/registration-profile-step";
import type { RegistrationSkillStepValue } from "@features/registration-skill-step";

import {
  hasValidationErrors,
  validateAccountStep,
  validateProfileStep,
  validateSkillStep,
} from "./model";

const VALID_ACCOUNT: RegistrationAccountStepValue = {
  email: "anna@example.com",
  password: "password123",
};

const VALID_PROFILE: RegistrationProfileStepValue = {
  avatarFile: null,
  avatarPreview: null,
  name: "Анна",
  birthDate: new Date("1995-05-12T00:00:00"),
  gender: "female",
  city: "moscow",
  learnCategory: ["languages"],
  learnSubcategory: ["english"],
};

const VALID_SKILL: RegistrationSkillStepValue = {
  skillName: "Фотография",
  teachCategory: "creativity",
  teachSubcategory: "photography",
  description: "Помогу разобраться с портретной съемкой",
  files: [],
};

describe("validateAccountStep", () => {
  test("возвращает ошибку для пустого email", () => {
    expect(
      validateAccountStep({
        ...VALID_ACCOUNT,
        email: "",
      }),
    ).toEqual({
      email: "Введите email",
    });
  });

  test("возвращает ошибку для некорректного email", () => {
    expect(
      validateAccountStep({
        ...VALID_ACCOUNT,
        email: "anna-at-example.com",
      }),
    ).toEqual({
      email: "Введите корректный email",
    });
  });

  test("возвращает ошибку для пароля короче 8 символов", () => {
    expect(
      validateAccountStep({
        ...VALID_ACCOUNT,
        password: "short",
      }),
    ).toEqual({
      password: "Пароль должен содержать не менее 8 знаков",
    });
  });

  test("не возвращает ошибок для валидных данных", () => {
    expect(validateAccountStep(VALID_ACCOUNT)).toEqual({});
  });
});

describe("validateProfileStep", () => {
  test("возвращает ошибки для пустых обязательных полей", () => {
    expect(
      validateProfileStep({
        ...VALID_PROFILE,
        name: "",
        birthDate: null,
        gender: "",
        city: "",
        learnCategory: [],
        learnSubcategory: [],
      }),
    ).toEqual({
      name: "Введите имя",
      birthDate: "Выберите дату рождения",
      gender: "Выберите пол",
      city: "Выберите город",
      learnCategory: "Выберите хотя бы одну категорию",
      learnSubcategory: "Выберите хотя бы одну подкатегорию",
    });
  });

  test("возвращает ошибку для даты рождения в будущем", () => {
    const tomorrow = new Date();

    tomorrow.setDate(tomorrow.getDate() + 1);

    expect(
      validateProfileStep({
        ...VALID_PROFILE,
        birthDate: tomorrow,
      }),
    ).toEqual({
      birthDate: "Дата рождения не может быть в будущем",
    });
  });

  test("не возвращает ошибок для валидных данных", () => {
    expect(validateProfileStep(VALID_PROFILE)).toEqual({});
  });
});

describe("validateSkillStep", () => {
  test("возвращает ошибки для пустых обязательных полей", () => {
    expect(
      validateSkillStep({
        ...VALID_SKILL,
        skillName: "",
        teachCategory: "",
        teachSubcategory: "",
        description: "",
      }),
    ).toEqual({
      skillName: "Введите название навыка",
      teachCategory: "Выберите категорию навыка",
      teachSubcategory: "Выберите подкатегорию навыка",
      description: "Добавьте описание навыка",
    });
  });

  test("не возвращает ошибок для валидных данных", () => {
    expect(validateSkillStep(VALID_SKILL)).toEqual({});
  });
});

describe("hasValidationErrors", () => {
  test("возвращает true, когда есть хотя бы одна ошибка", () => {
    expect(hasValidationErrors({ email: "Введите email" })).toBe(true);
  });

  test("возвращает false, когда ошибок нет", () => {
    expect(hasValidationErrors({})).toBe(false);
  });
});
