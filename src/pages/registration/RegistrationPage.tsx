import {
  RegistrationAccountStep,
  type RegistrationAccountStepValue,
} from "@features/registration-account-step";
import {
  RegistrationProfileStep,
  categoryOptions,
  cityOptions,
  genderOptions,
  subcategoryOptions,
  type RegistrationProfileStepValue,
} from "@features/registration-profile-step";
import {
  RegistrationSkillStep,
  type Option as RegistrationSkillCategoryOption,
  type SubcategoryOption as RegistrationSkillSubcategoryOption,
  type RegistrationSkillStepValue,
} from "@features/registration-skill-step";
import LightBulbIllustration from "@shared/assets/icons/light-bulb.svg?react";
import SchoolBoardIllustration from "@shared/assets/icons/school-board.svg?react";
import UserInfoIllustration from "@shared/assets/icons/user info.svg?react";
import { skillCategories } from "@shared/mocks/skillCategories";
import { RegistrationProgress } from "@shared/ui/registration-progress";
import { AuthShell } from "@widgets/auth-shell";
import clsx from "clsx";
import { startTransition, useState } from "react";
import { useNavigate } from "react-router-dom";

import styles from "./RegistrationPage.module.css";

const TOTAL_STEPS = 3;

const registrationSkillCategoryOptions: RegistrationSkillCategoryOption[] =
  skillCategories.map((category) => ({
    label: category.title,
    value: category.id,
  }));

const registrationSkillSubcategoryOptions: RegistrationSkillSubcategoryOption[] =
  skillCategories.flatMap((category) =>
    category.subcategories.map((subcategory) => ({
      label: subcategory,
      value: `${category.id}:${subcategory}`,
      categoryId: category.id,
    })),
  );

const INITIAL_ACCOUNT_STATE: RegistrationAccountStepValue = {
  email: "",
  password: "",
};

const INITIAL_PROFILE_STATE: RegistrationProfileStepValue = {
  avatarFile: null,
  avatarPreview: null,
  name: "",
  birthDate: "",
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
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [registrationState, setRegistrationState] =
    useState<RegistrationState>(INITIAL_STATE);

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

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      startTransition(() => {
        setCurrentStep((prevStep) => prevStep + 1);
      });
      return;
    }

    navigate("/", { replace: true });
  };

  const handleBack = () => {
    if (currentStep <= 1) {
      return;
    }

    startTransition(() => {
      setCurrentStep((prevStep) => prevStep - 1);
    });
  };

  const currentCopy = STEP_COPY[currentStep as keyof typeof STEP_COPY];
  const skillSubcategoryOptions = registrationSkillSubcategoryOptions.filter(
    (option) => option.categoryId === registrationState.skill.teachCategory,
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
          onChange={updateSection("account")}
          onNext={handleNext}
        />
      )}

      {currentStep === 2 && (
        <RegistrationProfileStep
          value={registrationState.profile}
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
          onChange={updateSection("skill")}
          onBack={handleBack}
          onNext={handleNext}
          nextLabel="Завершить регистрацию"
          categoryOptions={registrationSkillCategoryOptions}
          subcategoryOptions={skillSubcategoryOptions}
        />
      )}
    </AuthShell>
  );
};
