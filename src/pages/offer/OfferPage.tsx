import { SkillDetailsCard } from "@entities/skill/ui/skill-details-card";
import {
  UserCard,
  type UserCardData,
  type UserCardId,
} from "@entities/user/ui/user-card";
import { NotFoundPage } from "@pages/not-found/NotFoundPage";
import {
  getCityById,
  getOfferById,
  getRelatedOffers,
  getSkillCategoryById,
  getSkillSubcategoryById,
  getUserById,
  type MockOffer,
} from "@shared/mocks";
import { Typography } from "@shared/ui/Typography/Typography";
import { Footer } from "@widgets/footer";
import { Header } from "@widgets/header";
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import styles from "./OfferPage.module.css";

const HEADER_NAVIGATION_ITEMS = [{ label: "О проекте", href: "/profile" }];
const RELATED_STORAGE_KEY_PREFIX = "skillswap-related-liked";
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
    about: author.bio,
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

const readRelatedLikes = (storageKey: string): Set<string> => {
  if (typeof window === "undefined") {
    return new Set();
  }

  try {
    const raw = window.localStorage.getItem(storageKey);

    if (!raw) {
      return new Set();
    }

    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return new Set();
    }

    return new Set(
      parsed.filter((value): value is string => typeof value === "string"),
    );
  } catch {
    return new Set();
  }
};

const writeRelatedLikes = (storageKey: string, likes: Set<string>): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(Array.from(likes)));
  } catch {
    // Ignore localStorage errors to keep the page functional.
  }
};

export const OfferPage = () => {
  const { offerId } = useParams<{ offerId: string }>();
  const navigate = useNavigate();

  const offer = useMemo(
    () => (offerId ? getOfferById(offerId) : undefined),
    [offerId],
  );

  const storageKey = offer
    ? `${RELATED_STORAGE_KEY_PREFIX}:${offer.id}`
    : `${RELATED_STORAGE_KEY_PREFIX}:`;

  const [mainLikesByOfferId, setMainLikesByOfferId] = useState<
    Record<string, MainOfferLikeState>
  >({});
  const [, setRelatedLikesVersion] = useState(0);

  const category = offer ? getSkillCategoryById(offer.categoryId) : undefined;
  const subcategory = offer
    ? getSkillSubcategoryById(offer.subcategoryId)
    : undefined;
  const mainLikeState = offer ? mainLikesByOfferId[offer.id] : undefined;
  const isMainLiked = mainLikeState?.isLiked ?? offer?.isLiked ?? false;
  const mainLikesCount =
    mainLikeState?.likesCount ?? Math.max(offer?.likesCount ?? 0, 0);
  const relatedLikedIds = offer
    ? readRelatedLikes(storageKey)
    : new Set<string>();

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

    setMainLikesByOfferId((previousState) => {
      const currentState = previousState[offer.id] ?? {
        isLiked: offer.isLiked,
        likesCount: Math.max(offer.likesCount, 0),
      };
      const nextIsLiked = !currentState.isLiked;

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
  };

  const handleRelatedLikeToggle = (
    relatedOfferId: UserCardId,
    nextLiked: boolean,
  ): void => {
    if (!offer) {
      return;
    }

    const resolvedId = String(relatedOfferId);
    const nextLikes = readRelatedLikes(storageKey);

    if (nextLiked) {
      nextLikes.add(resolvedId);
    } else {
      nextLikes.delete(resolvedId);
    }

    writeRelatedLikes(storageKey, nextLikes);
    setRelatedLikesVersion((previousValue) => previousValue + 1);
  };

  const handleRelatedDetailsClick = (relatedOfferId: UserCardId): void => {
    navigate(`/offers/${String(relatedOfferId)}`);
  };

  if (!offer || !authorCardData) {
    return <NotFoundPage />;
  }

  return (
    <div className={styles.page}>
      <Header navigationItems={HEADER_NAVIGATION_ITEMS} />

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
                onExchangeClick={noop}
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
                    isLiked={relatedLikedIds.has(item.offerId)}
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
