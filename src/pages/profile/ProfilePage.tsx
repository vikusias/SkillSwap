import { userActions, type User as AuthUser } from "@entities/user";
import {
  ProfilePersonalDataForm,
  type ProfilePersonalDataValue,
} from "@features/profile-personal-data-form";
import { Request, MessageText, Like, Idea, User } from "@shared/assets/icons";
import { cityOptions, genderOptions } from "@shared/mocks";
import { useAppDispatch, useAppSelector } from "@shared/model";
import { Footer } from "@widgets/footer";
import { Header } from "@widgets/header";
import {
  ProfileSidebar,
  type ProfileSidebarItem,
  type ProfileSidebarItemId,
} from "@widgets/profile-sidebar";
import { useMemo, useState } from "react";

import {
  areProfilePersonalDataEqual,
  createProfilePersonalDataValue,
  getCityLabelByValue,
  getProfileStorageKey,
  mergeStoredProfilePersonalData,
  parseStoredProfilePersonalData,
  sanitizeProfilePersonalDataValue,
  serializeProfilePersonalData,
  validateProfilePersonalData,
} from "./model";
import styles from "./ProfilePage.module.css";

const SIDEBAR_ITEMS: ProfileSidebarItem[] = [
  {
    id: "requests",
    label: "Заявки",
    icon: Request,
  },
  {
    id: "exchanges",
    label: "Мои обмены",
    icon: MessageText,
  },
  {
    id: "favorites",
    label: "Избранное",
    icon: Like,
  },
  {
    id: "skills",
    label: "Мои навыки",
    icon: Idea,
  },
  {
    id: "personal-data",
    label: "Личные данные",
    icon: User,
  },
];

const HEADER_NAVIGATION_ITEMS = [{ label: "О проекте", href: "/profile" }];

const ProfilePageContent = ({ authData }: { authData: AuthUser }) => {
  const dispatch = useAppDispatch();
  const storageKey = getProfileStorageKey(authData.id);
  const initialValue = useMemo<ProfilePersonalDataValue>(() => {
    const baseValue = createProfilePersonalDataValue(authData, cityOptions);

    if (typeof window === "undefined") {
      return baseValue;
    }

    return mergeStoredProfilePersonalData(
      baseValue,
      parseStoredProfilePersonalData(window.localStorage.getItem(storageKey)),
      cityOptions,
    );
  }, [authData, storageKey]);
  const [savedValue, setSavedValue] =
    useState<ProfilePersonalDataValue>(initialValue);
  const [formValue, setFormValue] =
    useState<ProfilePersonalDataValue>(initialValue);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [activeItemId, setActiveItemId] =
    useState<ProfileSidebarItemId>("personal-data");

  const validationErrors = useMemo(
    () =>
      hasAttemptedSubmit ? validateProfilePersonalData(formValue) : undefined,
    [formValue, hasAttemptedSubmit],
  );
  const isDirty = !areProfilePersonalDataEqual(formValue, savedValue);

  const handleChange = (patch: Partial<ProfilePersonalDataValue>) => {
    setFormValue((prevState) => ({
      ...prevState,
      ...patch,
    }));

    if (saveMessage) {
      setSaveMessage("");
    }
  };

  const handleSubmit = () => {
    const nextErrors = validateProfilePersonalData(formValue);

    setHasAttemptedSubmit(true);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const sanitizedValue = sanitizeProfilePersonalDataValue(formValue);
    const persistedValue = {
      ...sanitizedValue,
      avatarFile: null,
    };
    const resolvedCity = getCityLabelByValue(persistedValue.city, cityOptions);

    try {
      window.localStorage.setItem(
        storageKey,
        serializeProfilePersonalData(persistedValue),
      );
    } catch {
      // Ignore storage errors and still keep the UI in sync.
    }

    setSavedValue(persistedValue);
    setFormValue(persistedValue);
    setHasAttemptedSubmit(false);
    setSaveMessage("Данные сохранены");

    dispatch(
      userActions.setAuthData({
        ...authData,
        email: persistedValue.email,
        firstName: persistedValue.name,
        avatar: persistedValue.avatarPreview ?? "",
        city: resolvedCity,
      }),
    );
  };

  const handleSidebarItemClick = (itemId: ProfileSidebarItemId) => {
    if (itemId === "personal-data") {
      setActiveItemId("personal-data");
    }
  };

  return (
    <div className={styles.page}>
      <Header
        isAuth
        user={{
          name: authData.firstName,
          avatar: authData.avatar,
        }}
        navigationItems={HEADER_NAVIGATION_ITEMS}
      />

      <main className={styles.main}>
        <div className={styles.content}>
          <ProfileSidebar
            className={styles.sidebar}
            items={SIDEBAR_ITEMS}
            activeItemId={activeItemId}
            onItemClick={handleSidebarItemClick}
          />

          <section className={styles.formSection}>
            <ProfilePersonalDataForm
              value={formValue}
              errors={validationErrors}
              genderOptions={genderOptions}
              cityOptions={cityOptions}
              isSaveDisabled={!isDirty}
              saveMessage={saveMessage}
              onChange={handleChange}
              onSubmit={handleSubmit}
            />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export const ProfilePage = () => {
  const authData = useAppSelector((state) => state.user.authData);

  if (!authData) {
    return null;
  }

  return <ProfilePageContent authData={authData} />;
};
