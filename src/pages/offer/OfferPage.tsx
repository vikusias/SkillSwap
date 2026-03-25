import { SkillDetailsCard } from "@entities/skill/ui/skill-details-card";
import {
  UserCard,
  type UserCardData,
  type UserCardId,
} from "@entities/user/ui/user-card";
import { NotFoundPage } from "@pages/not-found/NotFoundPage";
import {
  readExchangeRequestedOfferIds,
  writeExchangeRequestedOfferIds,
} from "@shared/lib/session/exchangeRequests";
import {
  readFavoriteOfferIds,
  writeFavoriteOfferIds,
} from "@shared/lib/session/favorites";
import { readProfileAboutByUserId } from "@shared/lib/profile/about";
import {
  getCityById,
  getOfferById,
  getRelatedOffers,
  getSkillCategoryById,
  getSkillSubcategoryById,
  getUserById,
  type MockOffer,
} from "@shared/mocks";
import { useAppSelector } from "@shared/model";
import { Typography } from "@shared/ui/Typography/Typography";
import { Footer } from "@widgets/footer";
import { Header } from "@widgets/header";
import { useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import styles from "./OfferPage.module.css";

const HEADER_NAVIGATION_ITEMS = [{ label: "О проекте" }];
const RELATED_OFFERS_LIMIT = 4;
const EMPTY_RELATED_TEXT = "Похожих предложений пока нет.";

type RelatedCardItem = {
  offerId: string;
  user: UserCardData;
};

type MainOfferLikeState = {
  isLiked: boolean;
  likesCount: number;
};

const noop = (): void => undefined;

const toLearningSkillTag = (skillId: string) => {
  const skill = getSkillSubcategoryById(skillId);

  if (!skill) {
    return null;
  }

  return {
    id: skill.id,
    label: skill.title,
    color: skill.categoryTagColor,
  };
};

const buildUserCardDataFromOffer = (
  offer: MockOffer,
  cardId: string,
): UserCardData | null => {
  const author = getUserById(offer.authorId);

  if (!author) {
    return null;
  }

  const city = getCityById(author.cityId);
  const teachSkill = getSkillSubcategoryById(offer.subcategoryId);
  const learningSkills = author.learningSkillIds
    .map(toLearningSkillTag)
    .filter((skill): skill is NonNullable<typeof skill> => Boolean(skill));

  return {
    id: cardId,
    name: author.name,
    city: city?.title,
    age: author.age,
    avatarSrc: author.avatarSrc,
    avatarAlt: `Аватар пользователя ${author.name}`,
    about: readProfileAboutByUserId(author.id) ?? author.bio,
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

export const OfferPage = () => {
  const { offerId } = useParams<{ offerId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const authData = useAppSelector((state) => state.user.authData);
  const isAuthenticated = Boolean(authData);

  const offer = useMemo(
    () => (offerId ? getOfferById(offerId) : undefined),
    [offerId],
  );

  const [mainLikesByOfferId, setMainLikesByOfferId] = useState<
    Record<string, MainOfferLikeState>
  >({});
  const [exchangeRequestedOfferIds, setExchangeRequestedOfferIds] = useState<
    Set<string>
  >(() => readExchangeRequestedOfferIds());
  const [favoriteOfferIds, setFavoriteOfferIds] = useState<Set<string>>(() =>
    readFavoriteOfferIds(),
  );

  const category = offer ? getSkillCategoryById(offer.categoryId) : undefined;
  const subcategory = offer
    ? getSkillSubcategoryById(offer.subcategoryId)
    : undefined;
  const mainLikeState = offer ? mainLikesByOfferId[offer.id] : undefined;
  const isMainInitiallyLiked = offer
    ? favoriteOfferIds.has(offer.id) || offer.isLiked
    : false;
  const mainInitialLikesCount = offer
    ? Math.max(
        offer.likesCount + (isMainInitiallyLiked && !offer.isLiked ? 1 : 0),
        0,
      )
    : 0;
  const isMainLiked = mainLikeState?.isLiked ?? isMainInitiallyLiked;
  const mainLikesCount = mainLikeState?.likesCount ?? mainInitialLikesCount;
  const isExchangeRequested = offer
    ? exchangeRequestedOfferIds.has(offer.id)
    : false;
  const isOwnOffer = offer ? authData?.id === offer.authorId : false;

  const authorCardData = useMemo(
    () => (offer ? buildUserCardDataFromOffer(offer, offer.id) : null),
    [offer],
  );

  const relatedOffers = useMemo(
    () => (offer ? getRelatedOffers(offer.id, RELATED_OFFERS_LIMIT) : []),
    [offer],
  );

  const relatedCards = useMemo<RelatedCardItem[]>(
    () =>
      relatedOffers
        .map((relatedOffer) => {
          const user = buildUserCardDataFromOffer(
            relatedOffer,
            relatedOffer.id,
          );

          if (!user) {
            return null;
          }

          return {
            offerId: relatedOffer.id,
            user,
          };
        })
        .filter((item): item is RelatedCardItem => Boolean(item)),
    [relatedOffers],
  );

  const handleMainLikeToggle = (): void => {
    if (!offer) {
      return;
    }

    let nextIsLiked = false;

    setMainLikesByOfferId((previousState) => {
      const currentState = previousState[offer.id] ?? {
        isLiked: isMainInitiallyLiked,
        likesCount: mainInitialLikesCount,
      };
      nextIsLiked = !currentState.isLiked;

      return {
        ...previousState,
        [offer.id]: {
          isLiked: nextIsLiked,
          likesCount: Math.max(
            currentState.likesCount + (nextIsLiked ? 1 : -1),
            0,
          ),
        },
      };
    });

    setFavoriteOfferIds((previousFavoriteIds) => {
      const nextFavoriteIds = new Set(previousFavoriteIds);

      if (nextIsLiked) {
        nextFavoriteIds.add(offer.id);
      } else {
        nextFavoriteIds.delete(offer.id);
      }

      writeFavoriteOfferIds(nextFavoriteIds);

      return nextFavoriteIds;
    });
  };

  const handleRelatedLikeToggle = (
    relatedOfferId: UserCardId,
    nextLiked: boolean,
  ): void => {
    const resolvedId = String(relatedOfferId);

    setFavoriteOfferIds((previousFavoriteIds) => {
      const nextFavoriteIds = new Set(previousFavoriteIds);

      if (nextLiked) {
        nextFavoriteIds.add(resolvedId);
      } else {
        nextFavoriteIds.delete(resolvedId);
      }

      writeFavoriteOfferIds(nextFavoriteIds);

      return nextFavoriteIds;
    });
  };

  const handleRelatedDetailsClick = (relatedOfferId: UserCardId): void => {
    navigate(`/offers/${String(relatedOfferId)}`);
  };

  const handleExchangeClick = (): void => {
    if (!offer) {
      return;
    }

    if (isOwnOffer) {
      return;
    }

    if (!isAuthenticated) {
      navigate("/login", { state: { from: location } });
      return;
    }

    setExchangeRequestedOfferIds((previousIds) => {
      if (previousIds.has(offer.id)) {
        return previousIds;
      }

      const nextIds = new Set(previousIds);

      nextIds.add(offer.id);
      writeExchangeRequestedOfferIds(nextIds);

      return nextIds;
    });
  };

  if (!offer || !authorCardData) {
    return <NotFoundPage />;
  }

  return (
    <div className={styles.page}>
      <Header
        isAuth={Boolean(authData)}
        user={
          authData
            ? {
                name: authData.firstName,
                avatar: authData.avatar,
              }
            : undefined
        }
        navigationItems={HEADER_NAVIGATION_ITEMS}
        onFavoritesClick={() => navigate("/profile?tab=favorites")}
        onLoginClick={() => navigate("/login")}
        onRegisterClick={() => navigate("/register")}
      />

      <main className={styles.main}>
        <div className={styles.content}>
          <section className={styles.heroSection}>
            <div className={styles.authorColumn}>
              <UserCard
                user={authorCardData}
                isLiked={false}
                viewMode="detailed"
              />
            </div>

            <div className={styles.offerColumn}>
              <SkillDetailsCard
                mode="default"
                title={offer.title}
                category={category?.title}
                subcategory={subcategory?.title}
                description={offer.description}
                images={offer.gallery}
                isLiked={isMainLiked}
                likesCount={mainLikesCount}
                onLikeToggle={handleMainLikeToggle}
                onShareClick={noop}
                onMoreClick={noop}
                onExchangeClick={handleExchangeClick}
                isExchangeRequested={isExchangeRequested}
                isOwnOffer={isOwnOffer}
              />
            </div>
          </section>

          <section className={styles.relatedSection}>
            <Typography as="h2" variant="h2" className={styles.relatedTitle}>
              Похожие предложения
            </Typography>

            {relatedCards.length > 0 ? (
              <div className={styles.relatedGrid}>
                {relatedCards.map((item) => (
                  <UserCard
                    key={item.offerId}
                    user={item.user}
                    isLiked={favoriteOfferIds.has(item.offerId)}
                    learningSkillsLimit={2}
                    onLikeToggle={handleRelatedLikeToggle}
                    onDetailsClick={handleRelatedDetailsClick}
                  />
                ))}
              </div>
            ) : (
              <Typography as="p" variant="body1" color="secondary">
                {EMPTY_RELATED_TEXT}
              </Typography>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};
