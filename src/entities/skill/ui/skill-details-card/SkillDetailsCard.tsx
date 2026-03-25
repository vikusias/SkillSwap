import { Button, Icon, IconButton, ImageGallery, Typography } from "@shared/ui";
import type { ImageGalleryImage } from "@shared/ui";
import { Counter } from "@shared/ui/Counter";
import clsx from "clsx";

import styles from "./SkillDetailsCard.module.css";

export type SkillDetailsCardProps = {
  mode: "default" | "review";
  title: string;
  category?: string;
  subcategory?: string;
  description: string;
  images: ImageGalleryImage[];
  isLiked?: boolean;
  likesCount?: number;
  reviewTitle?: string;
  reviewSubtitle?: string;
  onLikeToggle?: () => void;
  onShareClick?: () => void;
  onMoreClick?: () => void;
  onExchangeClick?: () => void;
  isExchangeRequested?: boolean;
  isOwnOffer?: boolean;
  onEditClick?: () => void;
  onConfirmClick?: () => void;
  className?: string;
};

export const SkillDetailsCard = ({
  mode,
  title,
  category,
  subcategory,
  description,
  images,
  isLiked = false,
  likesCount = 0,
  reviewTitle = "Ваше предложение",
  reviewSubtitle = "Пожалуйста, проверьте и подтвердите правильность данных",
  onLikeToggle,
  onShareClick,
  onMoreClick,
  onExchangeClick,
  isExchangeRequested = false,
  isOwnOffer = false,
  onEditClick,
  onConfirmClick,
  className,
}: SkillDetailsCardProps) => {
  const isReview = mode === "review";
  const categoryText = [category, subcategory].filter(Boolean).join(" / ");
  const isExchangeButtonDisabled = isExchangeRequested || isOwnOffer;
  const exchangeButtonLabel = isExchangeRequested
    ? "Обмен предложен"
    : isOwnOffer
      ? "Ваше предложение"
      : "Предложить обмен";

  return (
    <article className={clsx(styles.skillCard, className)}>
      {isReview && (
        <div className={styles.headSection}>
          <Typography as="h2" variant="h2" className={styles.headTitle}>
            {reviewTitle}
          </Typography>
          <Typography
            as="p"
            variant="caption"
            color="secondary"
            className={styles.headText}
          >
            {reviewSubtitle}
          </Typography>
        </div>
      )}

      <div className={styles.mainSection}>
        <div
          className={clsx(
            styles.leftSection,
            isReview && styles.leftSectionEdit,
          )}
        >
          <div className={styles.info}>
            <Typography as="h1" variant="h1" className={styles.title}>
              {title}
            </Typography>
            {categoryText && (
              <Typography
                as="p"
                variant="caption"
                color="secondary"
                className={styles.subtitle}
              >
                {categoryText}
              </Typography>
            )}
            <Typography as="p" variant="body1" className={styles.description}>
              {description}
            </Typography>
          </div>

          <div className={styles.buttonsContainer}>
            {isReview ? (
              <>
                <Button
                  variant="secondary"
                  size="large"
                  onClick={onEditClick}
                  rightIcon={<Icon name="Edit" size="m" />}
                >
                  Редактировать
                </Button>
                <Button variant="primary" size="large" onClick={onConfirmClick}>
                  Готово
                </Button>
              </>
            ) : (
              <Button
                variant={isExchangeButtonDisabled ? "secondary" : "primary"}
                size="full"
                onClick={onExchangeClick}
                disabled={isExchangeButtonDisabled}
                leftIcon={
                  isExchangeRequested ? (
                    <Icon name="Clock" size="m" />
                  ) : undefined
                }
              >
                {exchangeButtonLabel}
              </Button>
            )}
          </div>
        </div>

        <div className={styles.rightSection}>
          {!isReview && (
            <div className={styles.iconsBar}>
              <div className={styles.likeControl}>
                <Counter
                  value={Math.max(likesCount, 0)}
                  className={styles.likesCounter}
                  showZero
                />
                <IconButton
                  icon="Like"
                  activeIcon="LikeActive"
                  isActive={isLiked}
                  size="m"
                  onClick={onLikeToggle}
                  aria-label={
                    isLiked
                      ? "Убрать предложение из избранного"
                      : "Добавить предложение в избранное"
                  }
                />
              </div>
              <IconButton
                icon="Share"
                size="m"
                onClick={onShareClick}
                aria-label="Поделиться"
              />
              <IconButton
                icon="MoreSquare"
                size="m"
                onClick={onMoreClick}
                aria-label="Ещё"
              />
            </div>
          )}
          <div className={styles.galleryWrapper}>
            <ImageGallery
              images={images}
              showNavigation={images.length > 1}
              thumbsPerView={3}
            />
          </div>
        </div>
      </div>
    </article>
  );
};
