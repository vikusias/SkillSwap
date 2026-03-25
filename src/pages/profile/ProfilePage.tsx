import {
  UserCard,
  type User as AuthUser,
  type UserCardData,
  type UserCardId,
  userActions,
} from "@entities";
import {
  ProfilePersonalDataForm,
  type ProfilePersonalDataValue,
} from "@features/profile-personal-data-form";
import { Request, MessageText, Like, Idea, User } from "@shared/assets/icons";
import {
  clearSessionAuthUser,
  writeSessionAuthUser,
} from "@shared/lib/session/authSession";
import {
  readFavoriteOfferIds,
  writeFavoriteOfferIds,
} from "@shared/lib/session/favorites";
import { readProfileAboutByUserId } from "@shared/lib/profile/about";
import {
  getDefaultPassword,
  readSessionPasswordByUserId,
  writeSessionPasswordByUserId,
} from "@shared/lib/session/passwordSession";
import {
  cityOptions,
  genderOptions,
  getCityById,
  getOfferById,
  getSkillCategoryById,
  getSkillSubcategoryById,
  getUserById,
} from "@shared/mocks";
import { useAppDispatch, useAppSelector } from "@shared/model";
import { Button, Typography } from "@shared/ui";
import { Footer } from "@widgets/footer";
import { Header } from "@widgets/header";
import {
  ProfileSidebar,
  type ProfileSidebarItem,
  type ProfileSidebarItemId,
} from "@widgets/profile-sidebar";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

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

const HEADER_NAVIGATION_ITEMS = [{ label: "О проекте" }];

const EMPTY_FAVORITES_TEXT =
  "Вы пока не добавили пользователей в избранное.";
const EMPTY_SKILLS_TEXT = "У вас пока нет добавленных навыков.";
const EMPTY_SECTION_TEXT = "Этот раздел пока находится в разработке.";

const resolveProfileTab = (
  tabValue: string | null,
): ProfileSidebarItemId => {
  switch (tabValue) {
    case "requests":
    case "exchanges":
    case "favorites":
    case "skills":
    case "personal-data":
      return tabValue;
    default:
      return "personal-data";
  }
};

const buildFavoriteCard = (offerId: string): UserCardData | null => {
  const offer = getOfferById(offerId);

  if (!offer) {
    return null;
  }

  const user = getUserById(offer.authorId);

  if (!user) {
    return null;
  }

  const city = getCityById(user.cityId)?.title;
  const teachSkill = getSkillSubcategoryById(offer.subcategoryId);
  const learningSkills = user.learningSkillIds
    .map((skillId) => {
      const skill = getSkillSubcategoryById(skillId);

      if (!skill) {
        return null;
      }

      return {
        id: skill.id,
        label: skill.title,
        color: skill.categoryTagColor,
      };
    })
    .filter((skill): skill is NonNullable<typeof skill> => Boolean(skill));

  return {
    id: offer.id,
    name: user.name,
    city,
    age: user.age,
    avatarSrc: user.avatarSrc,
    avatarAlt: `Аватар пользователя ${user.name}`,
    about: readProfileAboutByUserId(user.id) ?? user.bio,
    teachSkill: teachSkill
      ? {
          id: teachSkill.id,
          label: teachSkill.title,
          color: teachSkill.categoryTagColor,
        }
      : null,
    learningSkills,
    likesCount: offer.likesCount,
  };
};

const ProfilePageContent = ({ authData }: { authData: AuthUser }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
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
    useState<ProfileSidebarItemId>(resolveProfileTab(searchParams.get("tab")));
  const [isPasswordEditVisible, setIsPasswordEditVisible] = useState(false);
  const [savedPassword, setSavedPassword] = useState(
    () => readSessionPasswordByUserId(authData.id) ?? getDefaultPassword(),
  );
  const [passwordValue, setPasswordValue] = useState(savedPassword);
  const [favoriteOfferIds, setFavoriteOfferIds] = useState<Set<string>>(() =>
    readFavoriteOfferIds(),
  );

  const validationErrors = useMemo(
    () =>
      hasAttemptedSubmit ? validateProfilePersonalData(formValue) : undefined,
    [formValue, hasAttemptedSubmit],
  );
  const isPasswordDirty =
    isPasswordEditVisible && passwordValue.trim() !== savedPassword;
  const isDirty = !areProfilePersonalDataEqual(formValue, savedValue) || isPasswordDirty;

  const favoriteCards = Array.from(favoriteOfferIds)
    .map(buildFavoriteCard)
    .filter((card): card is UserCardData => Boolean(card));

  useEffect(() => {
    const nextTab = resolveProfileTab(searchParams.get("tab"));

    setActiveItemId((previousTab) =>
      previousTab === nextTab ? previousTab : nextTab,
    );
  }, [searchParams]);

  const handleChange = (patch: Partial<ProfilePersonalDataValue>) => {
    setFormValue((prevState) => ({
      ...prevState,
      ...patch,
    }));

    if (saveMessage) {
      setSaveMessage("");
    }
  };

  const handlePasswordChange = (nextPassword: string) => {
    setPasswordValue(nextPassword);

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

    if (isPasswordEditVisible && !passwordValue.trim()) {
      setSaveMessage("Введите пароль");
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

    const updatedAuthData: AuthUser = {
      ...authData,
      email: persistedValue.email,
      firstName: persistedValue.name,
      avatar: persistedValue.avatarPreview ?? "",
      city: resolvedCity,
    };

    if (isPasswordDirty) {
      const nextPassword = passwordValue.trim();

      writeSessionPasswordByUserId(authData.id, nextPassword);
      setSavedPassword(nextPassword);
      setPasswordValue(nextPassword);
    }

    setSavedValue(persistedValue);
    setFormValue(persistedValue);
    setHasAttemptedSubmit(false);
    setSaveMessage("Данные сохранены");

    dispatch(userActions.setAuthData(updatedAuthData));
    writeSessionAuthUser(updatedAuthData);
  };

  const handleSidebarItemClick = (itemId: ProfileSidebarItemId) => {
    setActiveItemId(itemId);
    setSearchParams((previousParams) => {
      const nextParams = new URLSearchParams(previousParams);

      nextParams.set("tab", itemId);
      return nextParams;
    });
  };

  const handleFavoriteToggle = (offerId: UserCardId, nextLiked: boolean) => {
    const resolvedOfferId = String(offerId);

    setFavoriteOfferIds((previousFavoriteIds) => {
      const nextFavoriteIds = new Set(previousFavoriteIds);

      if (nextLiked) {
        nextFavoriteIds.add(resolvedOfferId);
      } else {
        nextFavoriteIds.delete(resolvedOfferId);
      }

      writeFavoriteOfferIds(nextFavoriteIds);

      return nextFavoriteIds;
    });
  };

  const handleLogout = () => {
    dispatch(userActions.logout());
    clearSessionAuthUser();

    try {
      window.localStorage.removeItem("token");
    } catch {
      // Ignore storage errors and still complete logout flow.
    }

    navigate("/", { replace: true });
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
        onFavoritesClick={() => navigate("/profile?tab=favorites")}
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
            {activeItemId === "personal-data" && (
              <ProfilePersonalDataForm
                value={formValue}
                errors={validationErrors}
                genderOptions={genderOptions}
                cityOptions={cityOptions}
                isSaveDisabled={!isDirty}
                saveMessage={saveMessage}
                onChange={handleChange}
                onSubmit={handleSubmit}
                onChangePasswordClick={() =>
                  setIsPasswordEditVisible((prevState) => !prevState)
                }
                isPasswordEditVisible={isPasswordEditVisible}
                passwordValue={passwordValue}
                onPasswordValueChange={handlePasswordChange}
              />
            )}

            {activeItemId === "skills" && (
              <div className={styles.tabSection}>
                <Typography as="h2" variant="h2" className={styles.tabTitle}>
                  Мои навыки
                </Typography>

                {authData.offeringSkills.length > 0 ? (
                  <div className={styles.skillsGrid}>
                    {authData.offeringSkills.map((skill) => {
                      const category = getSkillCategoryById(skill.categoryId)?.title;
                      const subcategory = getSkillSubcategoryById(
                        skill.subCategoryId,
                      )?.title;

                      return (
                        <article key={skill.id} className={styles.skillCard}>
                          <Typography as="h3" variant="h3">
                            {skill.name}
                          </Typography>
                          <Typography
                            as="p"
                            variant="caption"
                            color="secondary"
                            className={styles.skillMeta}
                          >
                            {[category, subcategory].filter(Boolean).join(" / ")}
                          </Typography>
                          <Typography as="p" variant="body1">
                            {skill.description || "Описание пока не добавлено"}
                          </Typography>

                          {skill.gallery?.[0] ? (
                            <img
                              src={skill.gallery[0]}
                              alt={`Изображение навыка ${skill.name}`}
                              className={styles.skillPreview}
                            />
                          ) : (
                            <Typography as="p" variant="caption" color="secondary">
                              Изображения не добавлены
                            </Typography>
                          )}
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <Typography as="p" variant="body1" color="secondary">
                    {EMPTY_SKILLS_TEXT}
                  </Typography>
                )}
              </div>
            )}

            {activeItemId === "favorites" && (
              <div className={styles.tabSection}>
                <Typography as="h2" variant="h2" className={styles.tabTitle}>
                  Избранное
                </Typography>

                {favoriteCards.length > 0 ? (
                  <div className={styles.favoritesGrid}>
                    {favoriteCards.map((card) => (
                      <UserCard
                        key={card.id}
                        user={card}
                        isLiked
                        onLikeToggle={handleFavoriteToggle}
                        onDetailsClick={(offerId) =>
                          navigate(`/offers/${String(offerId)}`)
                        }
                      />
                    ))}
                  </div>
                ) : (
                  <Typography as="p" variant="body1" color="secondary">
                    {EMPTY_FAVORITES_TEXT}
                  </Typography>
                )}
              </div>
            )}

            {activeItemId !== "personal-data" &&
              activeItemId !== "skills" &&
              activeItemId !== "favorites" && (
                <div className={styles.tabSection}>
                  <Typography as="h2" variant="h2" className={styles.tabTitle}>
                    {SIDEBAR_ITEMS.find((item) => item.id === activeItemId)?.label}
                  </Typography>
                  <Typography as="p" variant="body1" color="secondary">
                    {EMPTY_SECTION_TEXT}
                  </Typography>
                </div>
              )}

            <div className={styles.sectionActionsBottom}>
              <Button
                type="button"
                variant="tertiary"
                size="small"
                className={styles.logoutButton}
                onClick={handleLogout}
              >
                Выйти
              </Button>
            </div>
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
