import { SkillDetailsCard } from "@entities";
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
import {
  categoryOptions,
  cityOptions,
  getSkillCategoryById,
  getSkillSubcategoryById,
  genderOptions,
  subcategoryOptions,
} from "@shared/mocks";
import { Button, Icon, type ImageGalleryImage, Typography } from "@shared/ui";
import { Modal } from "@shared/ui/modal/modal";
import { RegistrationProgress } from "@shared/ui/registration-progress";
import { AuthShell } from "@widgets/auth-shell";
import clsx from "clsx";
import { startTransition, useEffect, useMemo, useState } from "react";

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

export const RegistrationPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [registrationState, setRegistrationState] =
    useState<RegistrationState>(INITIAL_STATE);
  const [validatedSteps, setValidatedSteps] = useState(INITIAL_VALIDATED_STEPS);
  const [isReviewModalOpened, setIsReviewModalOpened] = useState(false);
  const [isSuccessModalOpened, setIsSuccessModalOpened] = useState(false);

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

  const handleReviewConfirm = () => {
    submitRegistrationDraft();
    setIsReviewModalOpened(false);
    setIsSuccessModalOpened(true);
  };

  const handleSuccessClose = () => setIsSuccessModalOpened(false);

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

      <Modal isModalOpened={isSuccessModalOpened} onClose={handleSuccessClose}>
        <div className={styles.successModalContent}>
          <Icon
            name="Done"
            size={80}
            color="var(--color-brand-green-dark)"
            ariaLabel="Предложение создано"
            className={styles.successIcon}
          />
          <div className={styles.successText}>
            <Typography as="h2" variant="h2">
              Ваше предложение создано
            </Typography>
            <Typography as="p" variant="body1" color="secondary">
              Сейчас данные не отправляются на сервер, но сценарий подтверждения
              уже готов к подключению сохранения.
            </Typography>
          </div>
          <Button
            variant="primary"
            size="full"
            className={styles.successButton}
            onClick={handleSuccessClose}
          >
            Понятно
          </Button>
        </div>
      </Modal>
    </AuthShell>
  );
};
