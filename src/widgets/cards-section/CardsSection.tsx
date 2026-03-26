import {
  UserCard,
  type UserCardData,
  type UserCardId,
  type UserCardProps,
} from "@entities";
import { Button, Icon, Loader, Typography } from "@shared/ui";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

import styles from "./CardsSection.module.css";

const DEFAULT_ACTION_LABEL = "Смотреть все";
const DEFAULT_COLLAPSE_ACTION_LABEL = "Свернуть";
const DEFAULT_EMPTY_STATE_TEXT = "Пока в этом разделе нет пользователей.";
const MAX_VISIBLE_CARDS = 3;
const LAZY_LOAD_CHUNK_SIZE = 20;

export interface CardsSectionItem {
  user: UserCardData;
  isLiked: boolean;
  isExchangeRequested?: boolean;
}

export interface CardsSectionProps {
  title: string;
  items: CardsSectionItem[];
  className?: string;
  showActionButton?: boolean;
  actionLabel?: string;
  collapseActionLabel?: string;
  emptyStateText?: string;
  avatarSize?: UserCardProps["avatarSize"];
  learningSkillsLimit?: UserCardProps["learningSkillsLimit"];
  onShowAllClick?: () => void;
  isExpanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (nextExpanded: boolean) => void;
  onLikeToggle?: (userId: UserCardId, nextLiked: boolean) => void;
  onDetailsClick?: (userId: UserCardId) => void;
}

export const CardsSection = ({
  title,
  items,
  className,
  showActionButton = true,
  actionLabel = DEFAULT_ACTION_LABEL,
  collapseActionLabel = DEFAULT_COLLAPSE_ACTION_LABEL,
  emptyStateText = DEFAULT_EMPTY_STATE_TEXT,
  avatarSize,
  learningSkillsLimit,
  onShowAllClick,
  isExpanded,
  defaultExpanded = false,
  onExpandedChange,
  onLikeToggle,
  onDetailsClick,
}: CardsSectionProps) => {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const [lazyItemsLimit, setLazyItemsLimit] = useState(LAZY_LOAD_CHUNK_SIZE);
  const lazyLoaderRef = useRef<HTMLDivElement | null>(null);
  const wasIntersectingRef = useRef(false);
  const isControlled = isExpanded !== undefined;
  const resolvedExpanded = isControlled ? isExpanded : internalExpanded;
  const hasHiddenItems = items.length > MAX_VISIBLE_CARDS;
  const canToggleVisibleItems = showActionButton && hasHiddenItems;
  const baseVisibleItems =
    canToggleVisibleItems && !resolvedExpanded
      ? items.slice(0, MAX_VISIBLE_CARDS)
      : items;
  const isLazyLoadingEnabled = baseVisibleItems.length > LAZY_LOAD_CHUNK_SIZE;
  const visibleItems = isLazyLoadingEnabled
    ? baseVisibleItems.slice(0, lazyItemsLimit)
    : baseVisibleItems;
  const hasMoreLazyItems =
    isLazyLoadingEnabled && visibleItems.length < baseVisibleItems.length;
  const hasVisibleItems = visibleItems.length > 0;
  const resolvedActionLabel = resolvedExpanded
    ? collapseActionLabel
    : actionLabel;

  useEffect(() => {
    setLazyItemsLimit(LAZY_LOAD_CHUNK_SIZE);
    wasIntersectingRef.current = false;
  }, [canToggleVisibleItems, items.length, resolvedExpanded]);

  useEffect(() => {
    if (!hasMoreLazyItems) {
      return;
    }

    if (typeof window !== "undefined" && !("IntersectionObserver" in window)) {
      setLazyItemsLimit(baseVisibleItems.length);
      return;
    }

    const target = lazyLoaderRef.current;

    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (!entry) {
          return;
        }

        if (!entry.isIntersecting) {
          wasIntersectingRef.current = false;
          return;
        }

        if (wasIntersectingRef.current) {
          return;
        }

        wasIntersectingRef.current = true;

        setLazyItemsLimit((previousLimit) =>
          Math.min(previousLimit + LAZY_LOAD_CHUNK_SIZE, baseVisibleItems.length),
        );
      },
      {
        rootMargin: "80px 0px",
      },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [baseVisibleItems.length, hasMoreLazyItems]);

  const handleActionClick = (): void => {
    if (canToggleVisibleItems) {
      const nextExpanded = !resolvedExpanded;

      if (!isControlled) {
        setInternalExpanded(nextExpanded);
      }

      onExpandedChange?.(nextExpanded);
    }

    onShowAllClick?.();
  };

  return (
    <section className={clsx(styles.section, className)}>
      <div className={styles.header}>
        <Typography as="h1" variant="h1" className={styles.title}>
          {title}
        </Typography>

        {canToggleVisibleItems && (
          <Button
            type="button"
            variant="tertiary"
            size="small"
            className={styles.actionButton}
            rightIcon={
              <Icon
                name={resolvedExpanded ? "ChevronUp" : "ChevronRight"}
                size="m"
                color="var(--color-neutral-text-primary)"
              />
            }
            onClick={handleActionClick}
          >
            {resolvedActionLabel}
          </Button>
        )}
      </div>

      {hasVisibleItems ? (
        <>
          <div className={styles.grid}>
            {visibleItems.map((item) => (
              <UserCard
                key={item.user.id}
                user={item.user}
                isLiked={item.isLiked}
                isExchangeRequested={item.isExchangeRequested}
                avatarSize={avatarSize}
                learningSkillsLimit={learningSkillsLimit}
                onLikeToggle={onLikeToggle}
                onDetailsClick={onDetailsClick}
              />
            ))}
          </div>

          {hasMoreLazyItems && (
            <div ref={lazyLoaderRef} className={styles.lazyLoader}>
              <Loader size="sm" />
            </div>
          )}
        </>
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
