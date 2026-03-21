import { Button, IconButton, ImageGallery, Typography } from "@shared/ui";
import type { ImageGalleryImage } from "@shared/ui";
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
  reviewTitle?: string;
  reviewSubtitle?: string;
  onLikeToggle?: () => void;
  onShareClick?: () => void;
  onMoreClick?: () => void;
  onExchangeClick?: () => void;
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
  reviewTitle = "Ваше предложение",
  reviewSubtitle = "Пожалуйста, проверьте и подтвердите правильность данных",
  onLikeToggle,
  onShareClick,
  onMoreClick,
  onExchangeClick,
  onEditClick,
  onConfirmClick,
  className,
}: SkillDetailsCardProps) => {
  const isReview = mode === "review";
  const categoryText = [category, subcategory].filter(Boolean).join(" / ");

  return (
    <article className={clsx(styles.root, className)}>
      <div className={styles.content}>
        {isReview && (
          <div className={styles.reviewHeader}>
            <Typography as="h2" variant="h2">
              {reviewTitle}
            </Typography>
            <Typography as="p" variant="body1" color="secondary">
              {reviewSubtitle}
            </Typography>
          </div>
        )}

        <div className={styles.mainInfo}>
          <div className={styles.header}>
            <div>
              <Typography as="h1" variant="h1" className={styles.title}>
                {title}
              </Typography>
              {categoryText && (
                <Typography
                  as="p"
                  variant="body1"
                  color="secondary"
                  className={styles.category}
                >
                  {categoryText}
                </Typography>
              )}
            </div>

            {!isReview && (
              <div className={styles.actions}>
                <IconButton
                  icon="Like"
                  activeIcon="LikeActive"
                  isActive={isLiked}
                  size="l"
                  withBg
                  onClick={onLikeToggle}
                  aria-label="Нравится"
                />
                <IconButton
                  icon="Share"
                  size="l"
                  withBg
                  onClick={onShareClick}
                  aria-label="Поделиться"
                />
                <IconButton
                  icon="MoreSquare"
                  size="l"
                  withBg
                  onClick={onMoreClick}
                  aria-label="Ещё"
                />
              </div>
            )}
          </div>

          <Typography as="p" variant="body1" className={styles.description}>
            {description}
          </Typography>
        </div>

        <div className={styles.buttons}>
          {isReview ? (
            <>
              <Button
                variant="secondary"
                size="large"
                onClick={onEditClick}
                className={styles.button}
              >
                Редактировать
              </Button>
              <Button
                variant="primary"
                size="large"
                onClick={onConfirmClick}
                className={styles.button}
              >
                Готово
              </Button>
            </>
          ) : (
            <Button
              variant="primary"
              size="large"
              onClick={onExchangeClick}
              className={styles.button}
            >
              Предложить обмен
            </Button>
          )}
        </div>
      </div>

      <div className={styles.gallery}>
        <ImageGallery
          images={images}
          showNavigation={images.length > 1}
          thumbsPerView={3}
        />
      </div>
    </article>
  );
};
