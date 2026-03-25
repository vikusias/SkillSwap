import { Button, Icon, IconButton, Typography } from "@shared/ui";
import { Avatar } from "@shared/ui/Avatar";
import { Counter } from "@shared/ui/Counter";
import { SkillTag, type SkillTagProps } from "@shared/ui/SkillTag";
import clsx from "clsx";

import styles from "./UserCard.module.css";

const DEFAULT_LEARNING_SKILLS_LIMIT = 3;
const FALLBACK_LEARNING_COLORS: SkillTagProps["color"][] = [
  "blue",
  "green",
  "purple",
  "pink",
  "orange",
  "gray",
];

export type UserCardId = number | string;

export interface UserCardTag {
  id: UserCardId;
  label: string;
  color?: SkillTagProps["color"];
}

export interface UserCardData {
  id: UserCardId;
  name: string;
  city?: string;
  age?: number | null;
  avatarSrc?: string | null;
  avatarAlt?: string;
  teachSkill?: UserCardTag | null;
  learningSkills?: UserCardTag[];
  likesCount?: number;
  about?: string | null;
}

export interface UserCardProps {
  user: UserCardData;
  isLiked: boolean;
  isExchangeRequested?: boolean;
  avatarSize?: number | string;
  learningSkillsLimit?: number;
  showLikesCounter?: boolean;
  className?: string;
  viewMode?: "compact" | "detailed";
  onLikeToggle?: (userId: UserCardId, nextLiked: boolean) => void;
  onDetailsClick?: (userId: UserCardId) => void;
}

const getAgeLabel = (age?: number | null): string => {
  if (age == null) {
    return "";
  }

  const remainderByTen = age % 10;
  const remainderByHundred = age % 100;

  if (remainderByTen === 1 && remainderByHundred !== 11) {
    return `${age} год`;
  }

  if (
    remainderByTen >= 2 &&
    remainderByTen <= 4 &&
    (remainderByHundred < 12 || remainderByHundred > 14)
  ) {
    return `${age} года`;
  }

  return `${age} лет`;
};

const getMetaText = (city?: string, age?: number | null): string =>
  [city?.trim(), getAgeLabel(age)].filter(Boolean).join(", ");

const getLearningSkillColor = (
  tag: UserCardTag,
  index: number,
): SkillTagProps["color"] =>
  tag.color ??
  FALLBACK_LEARNING_COLORS[index % FALLBACK_LEARNING_COLORS.length];

export const UserCard = ({
  user,
  isLiked,
  isExchangeRequested = false,
  avatarSize = 100,
  learningSkillsLimit = DEFAULT_LEARNING_SKILLS_LIMIT,
  showLikesCounter = true,
  className,
  viewMode = "compact",
  onLikeToggle,
  onDetailsClick,
}: UserCardProps) => {
  const resolvedLimit = Math.max(0, learningSkillsLimit);
  const learningSkills = user.learningSkills ?? [];
  const visibleLearningSkills = learningSkills.slice(0, resolvedLimit);
  const hiddenLearningSkillsCount = Math.max(
    learningSkills.length - visibleLearningSkills.length,
    0,
  );
  const metaText = getMetaText(user.city, user.age);
  const likesCount = Math.max(user.likesCount ?? 0, 0);

  const handleLikeToggle = (): void => {
    onLikeToggle?.(user.id, !isLiked);
  };

  const isCompact = viewMode === "compact";
  const isDetailed = viewMode === "detailed";
  const shouldShowLikeCounter = isCompact && showLikesCounter;

  const handleDetailsClick = (): void => {
    if (isCompact && !isExchangeRequested) {
      onDetailsClick?.(user.id);
    }
  };

  return (
    <article
      className={clsx(styles.card, isDetailed && styles.cardDetailed, className)}
    >
      <header className={styles.header}>
        <div className={styles.profile}>
          <Avatar
            src={user.avatarSrc ?? undefined}
            alt={user.avatarAlt ?? `Аватар пользователя ${user.name}`}
            size={avatarSize}
          />

          <div className={styles.identity}>
            <Typography as="h3" variant="h3" className={styles.name}>
              {user.name}
            </Typography>

            {metaText && (
              <Typography
                as="p"
                variant="caption"
                color="primary"
                className={styles.meta}
              >
                {metaText}
              </Typography>
            )}
          </div>
        </div>
        {isCompact && (
          <div
            className={clsx(
              styles.likeControl,
              !shouldShowLikeCounter && styles.likeControlOnlyButton,
            )}
          >
            {shouldShowLikeCounter && (
              <Counter
                value={likesCount}
                className={styles.likesCounter}
                showZero
              />
            )}

            <IconButton
              icon="Like"
              activeIcon="LikeActive"
              isActive={isLiked}
              size="m"
              className={styles.likeButton}
              onClick={handleLikeToggle}
              aria-label={
                isLiked
                  ? "Убрать пользователя из избранного"
                  : "Добавить пользователя в избранное"
              }
            />
          </div>
        )}
      </header>
      {isDetailed && user.about?.trim() && (
        <Typography as="p" variant="body1" className={styles.about}>
          {user.about}
        </Typography>
      )}
      <div className={styles.content}>
        <section className={styles.section}>
          <Typography as="h4" variant="h4">
            Может научить:
          </Typography>

          {user.teachSkill ? (
            <SkillTag
              label={user.teachSkill.label}
              color={user.teachSkill.color ?? "yellow"}
              className={styles.teachSkillTag}
            />
          ) : (
            <Typography
              as="p"
              variant="caption"
              color="tertiary"
              className={styles.emptyText}
            >
              Навык не указан
            </Typography>
          )}
        </section>

        <section className={styles.section}>
          <Typography as="h4" variant="h4">
            Хочет научиться:
          </Typography>

          {learningSkills.length > 0 ? (
            <div className={styles.tags}>
              {visibleLearningSkills.map((skill, index) => (
                <SkillTag
                  key={skill.id}
                  label={skill.label}
                  color={getLearningSkillColor(skill, index)}
                />
              ))}

              {hiddenLearningSkillsCount > 0 && (
                <SkillTag
                  label={`+${hiddenLearningSkillsCount}`}
                  color="gray"
                />
              )}
            </div>
          ) : (
            <Typography
              as="p"
              variant="caption"
              color="tertiary"
              className={styles.emptyText}
            >
              Интересы не указаны
            </Typography>
          )}
        </section>
        {isCompact && (
          <Button
            type="button"
            variant={isExchangeRequested ? "secondary" : "primary"}
            size="full"
            className={styles.detailsButton}
            onClick={handleDetailsClick}
            disabled={isExchangeRequested}
            leftIcon={
              isExchangeRequested ? <Icon name="Clock" size="m" /> : undefined
            }
          >
            {isExchangeRequested ? "Обмен предложен" : "Подробнее"}
          </Button>
        )}
      </div>
    </article>
  );
};
