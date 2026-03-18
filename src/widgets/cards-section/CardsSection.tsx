import {
  UserCard,
  type UserCardData,
  type UserCardId,
  type UserCardProps,
} from "@entities";
import { Button, Icon, Typography } from "@shared/ui";
import clsx from "clsx";

import styles from "./CardsSection.module.css";

const DEFAULT_ACTION_LABEL = "Смотреть все";
const DEFAULT_EMPTY_STATE_TEXT = "Пока в этом разделе нет пользователей.";
const MAX_VISIBLE_CARDS = 3;

export interface CardsSectionItem {
  user: UserCardData;
  isLiked: boolean;
}

export interface CardsSectionProps {
  title: string;
  items: CardsSectionItem[];
  className?: string;
  actionLabel?: string;
  emptyStateText?: string;
  avatarSize?: UserCardProps["avatarSize"];
  learningSkillsLimit?: UserCardProps["learningSkillsLimit"];
  onShowAllClick?: () => void;
  onLikeToggle?: (userId: UserCardId, nextLiked: boolean) => void;
  onDetailsClick?: (userId: UserCardId) => void;
}

export const CardsSection = ({
  title,
  items,
  className,
  actionLabel = DEFAULT_ACTION_LABEL,
  emptyStateText = DEFAULT_EMPTY_STATE_TEXT,
  avatarSize,
  learningSkillsLimit,
  onShowAllClick,
  onLikeToggle,
  onDetailsClick,
}: CardsSectionProps) => {
  const visibleItems = items.slice(0, MAX_VISIBLE_CARDS);
  const hasVisibleItems = visibleItems.length > 0;

  return (
    <section className={clsx(styles.section, className)}>
      <div className={styles.header}>
        <Typography as="h1" variant="h1" className={styles.title}>
          {title}
        </Typography>

        <Button
          type="button"
          variant="tertiary"
          size="small"
          className={styles.actionButton}
          rightIcon={
            <Icon
              name="ChevronRight"
              size="m"
              color="var(--color-neutral-text-primary)"
            />
          }
          onClick={onShowAllClick}
        >
          {actionLabel}
        </Button>
      </div>

      {hasVisibleItems ? (
        <div className={styles.grid}>
          {visibleItems.map((item) => (
            <UserCard
              key={item.user.id}
              user={item.user}
              isLiked={item.isLiked}
              avatarSize={avatarSize}
              learningSkillsLimit={learningSkillsLimit}
              onLikeToggle={onLikeToggle}
              onDetailsClick={onDetailsClick}
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <Typography as="p" variant="body1" color="secondary">
            {emptyStateText}
          </Typography>
        </div>
      )}
    </section>
  );
};
