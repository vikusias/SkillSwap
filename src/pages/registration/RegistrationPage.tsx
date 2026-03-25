import {
  SkillDetailsCard,
  userActions,
  type User as AuthUser,
} from "@entities";
import {
  RegistrationAccountStep,
  type RegistrationAccountStepErrors,
  type RegistrationAccountStepValue,
} from "@features/registration-account-step";
import {
  RegistrationProfileStep,
  type RegistrationProfileStepErrors,
  type RegistrationProfileStepValue,
} from "@features/registration-profile-step";
import {
  RegistrationSkillStep,
  type RegistrationSkillStepErrors,
  type RegistrationSkillStepValue,
} from "@features/registration-skill-step";
import LightBulbIllustration from "@shared/assets/icons/light-bulb.svg?react";
import SchoolBoardIllustration from "@shared/assets/icons/school-board.svg?react";
import UserInfoIllustration from "@shared/assets/icons/user info.svg?react";
import { writeSessionAuthUser } from "@shared/lib/session/authSession";
import { appendSessionMarketplaceItem } from "@shared/lib/session/marketplaceSession";
import { writeSessionPasswordByUserId } from "@shared/lib/session/passwordSession";
import { writeSessionRegisteredAccount } from "@shared/lib/session/registeredAccounts";
import {
  categoryOptions,
  cityOptions,
  getCityById,
  getSkillCategoryById,
  getSkillSubcategoryById,
  genderOptions,
  subcategoryOptions,
  type MockOffer,
  type MockUser,
} from "@shared/mocks";
import { useAppDispatch } from "@shared/model";
import { type ImageGalleryImage } from "@shared/ui";
import { Modal } from "@shared/ui/modal/modal";
import { RegistrationProgress } from "@shared/ui/registration-progress";
import { AuthShell } from "@widgets/auth-shell";
import clsx from "clsx";
import { startTransition, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  buildRegistrationSubmissionPayload,
  hasValidationErrors,
  validateAccountStep,
  validateProfileStep,
  validateSkillStep,
} from "./model";
import styles from "./RegistrationPage.module.css";

const TOTAL_STEPS = 3;
const LAST_STEP = 3;

const INITIAL_ACCOUNT_STATE: RegistrationAccountStepValue = {
  email: "",
  password: "",
};

const INITIAL_PROFILE_STATE: RegistrationProfileStepValue = {
  avatarFile: null,
  avatarPreview: null,
  name: "",
  birthDate: null,
  gender: "",
  city: "",
  learnCategory: [],
  learnSubcategory: [],
};

const INITIAL_SKILL_STATE: RegistrationSkillStepValue = {
  skillName: "",
  teachCategory: "",
  teachSubcategory: "",
  description: "",
  files: [],
};

type RegistrationState = {
  account: RegistrationAccountStepValue;
  profile: RegistrationProfileStepValue;
  skill: RegistrationSkillStepValue;
};

const INITIAL_STATE: RegistrationState = {
  account: INITIAL_ACCOUNT_STATE,
  profile: INITIAL_PROFILE_STATE,
  skill: INITIAL_SKILL_STATE,
};

type RegistrationErrorsState = {
  account: RegistrationAccountStepErrors;
  profile: RegistrationProfileStepErrors;
  skill: RegistrationSkillStepErrors;
};

type ValidationStep = 1 | 2 | 3;
type ReviewImage = Exclude<ImageGalleryImage, string>;

const INITIAL_ERRORS: RegistrationErrorsState = {
  account: {},
  profile: {},
  skill: {},
};

const INITIAL_VALIDATED_STEPS: Record<ValidationStep, boolean> = {
  1: false,
  2: false,
  3: false,
};

const STEP_COPY = {
  1: {
    title: "Добро пожаловать в SkillSwap!",
    description:
      "Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми",
  },
  2: {
    title: "Расскажите немного о себе",
    description:
      "Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена",
  },
  3: {
    title: "Укажите, чем вы готовы поделиться",
    description:
      "Так другие люди смогут увидеть ваши предложения и предложить вам обмен",
  },
} as const;

const DEFAULT_BIO_TEXT =
  "Недавно присоединился к SkillSwap и открыт к обмену знаниями.";
const DEFAULT_AVATAR_PLACEHOLDER = "/avatar-placeholder.svg";
const PROFILE_STORAGE_KEY_PREFIX = "skillswap-profile-personal-data";

const resolveGenderId = (genderValue: string): string => {
  if (genderValue === "male" || genderValue === "female") {
    return genderValue;
  }

  return "unspecified";
};

const getAgeFromBirthDate = (birthDate: Date | null): number => {
  if (!birthDate) {
    return 18;
  }

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();
  const hasBirthdayPassed =
    monthDifference > 0 ||
    (monthDifference === 0 && today.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassed) {
    age -= 1;
  }

  return Math.max(age, 0);
};

const readFileAsDataUrl = (file: File): Promise<string | null> =>
  new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(typeof reader.result === "string" ? reader.result : null);
    };

    reader.onerror = () => resolve(null);

    reader.readAsDataURL(file);
  });

const getGalleryFromFiles = async (files: File[]): Promise<string[]> => {
  const galleryCandidates = await Promise.all(files.map(readFileAsDataUrl));

  return galleryCandidates.filter((galleryItem): galleryItem is string =>
    Boolean(galleryItem),
  );
};

const getFirstName = (fullName: string): string => {
  const [firstName] = fullName.trim().split(/\s+/);

  return firstName || "Пользователь";
};

const buildSessionMarketplaceItem = async (
  state: RegistrationState,
): Promise<{ user: MockUser; offer: MockOffer }> => {
  const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 10_000)}`;
  const userId = `session-user-${uniqueSuffix}`;
  const offerId = `session-offer-${uniqueSuffix}`;
  const genderId = resolveGenderId(state.profile.gender);
  const gallery = await getGalleryFromFiles(state.skill.files);
  const avatarSrc = state.profile.avatarPreview ?? DEFAULT_AVATAR_PLACEHOLDER;
  const description = state.skill.description.trim();

  return {
    user: {
      id: userId,
      name: state.profile.name.trim() || "Новый пользователь",
      cityId: state.profile.city,
      age: getAgeFromBirthDate(state.profile.birthDate),
      genderId,
      avatarSrc,
      bio: description || DEFAULT_BIO_TEXT,
      learningSkillIds: state.profile.learnSubcategory,
    },
    offer: {
      id: offerId,
      authorId: userId,
      title: state.skill.skillName.trim() || "Новый навык",
      categoryId: state.skill.teachCategory,
      subcategoryId: state.skill.teachSubcategory,
      createdAt: new Date().toISOString(),
      description,
      gallery,
      likesCount: 0,
      isLiked: false,
    },
  };
};

const buildAuthUserFromRegistration = (
  state: RegistrationState,
  sessionItem: { user: MockUser; offer: MockOffer },
): AuthUser => ({
  id: sessionItem.user.id,
  email: state.account.email.trim().toLowerCase(),
  firstName: getFirstName(state.profile.name),
  avatar: sessionItem.user.avatarSrc,
  city: getCityById(state.profile.city)?.title ?? "Не указан",
  age: sessionItem.user.age,
  likes: 0,
  learningSkills: state.profile.learnSubcategory
    .map((skillId) => {
      const skill = getSkillSubcategoryById(skillId);

      if (!skill) {
        return null;
      }

      return {
        categoryId: skill.categoryId,
        subCategoryId: skill.id,
        name: skill.title,
      };
    })
    .filter(
      (learningSkill): learningSkill is AuthUser["learningSkills"][number] =>
        Boolean(learningSkill),
    ),
  offeringSkills: [
    {
      id: sessionItem.offer.id,
      name: sessionItem.offer.title,
      categoryId: sessionItem.offer.categoryId,
      subCategoryId: sessionItem.offer.subcategoryId,
      description: sessionItem.offer.description,
      gallery: sessionItem.offer.gallery,
    },
  ],
});

const writeProfilePersonalDataAfterRegistration = (
  state: RegistrationState,
  authUser: AuthUser,
): void => {
  if (typeof window === "undefined") {
    return;
  }

  const profileStorageKey = `${PROFILE_STORAGE_KEY_PREFIX}:${authUser.id}`;

  try {
    window.localStorage.setItem(
      profileStorageKey,
      JSON.stringify({
        email: authUser.email,
        name: state.profile.name.trim(),
        birthDate: state.profile.birthDate
          ? state.profile.birthDate.toISOString()
          : null,
        gender: state.profile.gender,
        city: state.profile.city,
        about: state.skill.description.trim(),
        avatarPreview: state.profile.avatarPreview,
      }),
    );
  } catch {
    // Keep registration flow functional when storage is unavailable.
  }
};

export const RegistrationPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [registrationState, setRegistrationState] =
    useState<RegistrationState>(INITIAL_STATE);
  const [validatedSteps, setValidatedSteps] = useState(INITIAL_VALIDATED_STEPS);
  const [isReviewModalOpened, setIsReviewModalOpened] = useState(false);

  const updateSection =
    <Section extends keyof RegistrationState>(section: Section) =>
    (patch: Partial<RegistrationState[Section]>) => {
      setRegistrationState((prevState) => ({
        ...prevState,
        [section]: {
          ...prevState[section],
          ...patch,
        },
      }));
    };

  const validationErrors = useMemo<RegistrationErrorsState>(
    () => ({
      account: validatedSteps[1]
        ? validateAccountStep(registrationState.account)
        : INITIAL_ERRORS.account,
      profile: validatedSteps[2]
        ? validateProfileStep(registrationState.profile)
        : INITIAL_ERRORS.profile,
      skill: validatedSteps[3]
        ? validateSkillStep(registrationState.skill)
        : INITIAL_ERRORS.skill,
    }),
    [registrationState, validatedSteps],
  );

  const reviewImages = useMemo<ReviewImage[]>(
    () =>
      registrationState.skill.files.map((file, index) => ({
        alt: file.name,
        id: `${file.name}-${file.lastModified}-${index}`,
        src: URL.createObjectURL(file),
      })),
    [registrationState.skill.files],
  );

  useEffect(
    () => () => {
      reviewImages.forEach((image) => URL.revokeObjectURL(image.src));
    },
    [reviewImages],
  );

  const handleNext = () => {
    if (currentStep === 1) {
      const nextErrors = validateAccountStep(registrationState.account);

      setValidatedSteps((prevState) => ({ ...prevState, 1: true }));

      if (hasValidationErrors(nextErrors)) {
        return;
      }

      startTransition(() => {
        setCurrentStep(2);
      });

      return;
    }

    if (currentStep === 2) {
      const nextErrors = validateProfileStep(registrationState.profile);

      setValidatedSteps((prevState) => ({ ...prevState, 2: true }));

      if (hasValidationErrors(nextErrors)) {
        return;
      }

      startTransition(() => {
        setCurrentStep(3);
      });

      return;
    }

    const nextErrors = validateSkillStep(registrationState.skill);

    setValidatedSteps((prevState) => ({ ...prevState, 3: true }));

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    setIsReviewModalOpened(true);
  };

  const handleBack = () => {
    if (currentStep <= 1) {
      return;
    }

    startTransition(() => {
      setCurrentStep((prevStep) => prevStep - 1);
    });
  };

  const handleReviewClose = () => setIsReviewModalOpened(false);

  const handleReviewEdit = () => {
    setIsReviewModalOpened(false);
    startTransition(() => {
      setCurrentStep(LAST_STEP);
    });
  };

  // TODO: replace with API request when backend endpoint is available.
  const submitRegistrationDraft = () =>
    buildRegistrationSubmissionPayload(registrationState);

  const handleReviewConfirm = async () => {
    submitRegistrationDraft();

    const sessionMarketplaceItem =
      await buildSessionMarketplaceItem(registrationState);

    appendSessionMarketplaceItem(sessionMarketplaceItem);

    const authUser = buildAuthUserFromRegistration(
      registrationState,
      sessionMarketplaceItem,
    );

    writeSessionAuthUser(authUser);
    writeSessionPasswordByUserId(authUser.id, registrationState.account.password);
    writeSessionRegisteredAccount(authUser.email, authUser.id);
    writeProfilePersonalDataAfterRegistration(registrationState, authUser);
    dispatch(userActions.setAuthData(authUser));
    setIsReviewModalOpened(false);
    navigate("/", { replace: true });
  };

  const currentCopy = STEP_COPY[currentStep as keyof typeof STEP_COPY];
  const skillSubcategoryOptions = subcategoryOptions.filter(
    (option) => option.categoryId === registrationState.skill.teachCategory,
  );
  const selectedCategory = getSkillCategoryById(
    registrationState.skill.teachCategory,
  );
  const selectedSubcategory = getSkillSubcategoryById(
    registrationState.skill.teachSubcategory,
  );

  const asideIllustration =
    currentStep === 1 ? (
      <div className={clsx(styles.illustrationFrame, styles.ideaFrame)}>
        <LightBulbIllustration
          className={clsx(styles.illustrationIcon, styles.ideaIcon)}
        />
      </div>
    ) : currentStep === 2 ? (
      <div className={clsx(styles.illustrationFrame, styles.userFrame)}>
        <UserInfoIllustration
          className={clsx(styles.illustrationIcon, styles.userIcon)}
        />
      </div>
    ) : (
      <div className={clsx(styles.illustrationFrame, styles.editFrame)}>
        <SchoolBoardIllustration
          className={clsx(styles.illustrationIcon, styles.editIcon)}
        />
      </div>
    );

  return (
    <AuthShell
      header={
        <RegistrationProgress
          currentStep={currentStep}
          totalSteps={TOTAL_STEPS}
          className={styles.progress}
        />
      }
      asideIllustration={asideIllustration}
      asideTitle={currentCopy.title}
      asideDescription={currentCopy.description}
    >
      {currentStep === 1 && (
        <RegistrationAccountStep
          value={registrationState.account}
          errors={validationErrors.account}
          onChange={updateSection("account")}
          onNext={handleNext}
        />
      )}

      {currentStep === 2 && (
        <RegistrationProfileStep
          value={registrationState.profile}
          errors={validationErrors.profile}
          onChange={updateSection("profile")}
          onBack={handleBack}
          onNext={handleNext}
          genderOptions={genderOptions}
          cityOptions={cityOptions}
          categoryOptions={categoryOptions}
          subcategoryOptions={subcategoryOptions}
        />
      )}

      {currentStep === 3 && (
        <RegistrationSkillStep
          value={registrationState.skill}
          errors={validationErrors.skill}
          onChange={updateSection("skill")}
          onBack={handleBack}
          onNext={handleNext}
          nextLabel="Завершить регистрацию"
          categoryOptions={categoryOptions}
          subcategoryOptions={skillSubcategoryOptions}
        />
      )}

      <Modal
        isModalOpened={isReviewModalOpened}
        onClose={handleReviewClose}
        noPadding
      >
        <div className={styles.reviewModalContent}>
          <SkillDetailsCard
            mode="review"
            title={registrationState.skill.skillName || "Без названия"}
            category={selectedCategory?.title}
            subcategory={selectedSubcategory?.title}
            description={
              registrationState.skill.description ||
              "Описание пока не добавлено"
            }
            images={reviewImages}
            onEditClick={handleReviewEdit}
            onConfirmClick={handleReviewConfirm}
            className={styles.reviewCard}
          />
        </div>
      </Modal>
    </AuthShell>
  );
};
