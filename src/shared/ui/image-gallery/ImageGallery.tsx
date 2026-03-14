import clsx from "clsx";
import { useId, useMemo, useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper/types";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./ImageGallery.module.css";
import type { ImageGalleryImage, ImageGalleryProps } from "./type";

interface NormalizedImage {
  alt: string;
  id: number | string;
  src: string;
}

interface PreviewItem {
  index: number;
  remaining?: number;
}

const DEFAULT_THUMBS_PER_VIEW = 3;

const normalizeImage = (
  image: ImageGalleryImage,
  index: number,
): NormalizedImage => {
  if (typeof image === "string") {
    return {
      alt: `Изображение ${index + 1}`,
      id: index,
      src: image,
    };
  }

  return {
    alt: image.alt ?? `Изображение ${index + 1}`,
    id: image.id ?? index,
    src: image.src,
  };
};

const getSafeInitialSlide = (initialSlide: number, total: number): number => {
  if (total === 0) {
    return 0;
  }

  return Math.min(Math.max(initialSlide, 0), total - 1);
};

const getPreviewItems = (
  activeIndex: number,
  total: number,
  visibleCount: number,
): PreviewItem[] => {
  if (total <= 1) {
    return [];
  }

  const orderedIndexes = Array.from(
    { length: total - 1 },
    (_, offset) => (activeIndex + 1 + offset) % total,
  );

  if (orderedIndexes.length <= visibleCount) {
    return orderedIndexes.map((index) => ({ index }));
  }

  if (visibleCount <= 1) {
    return [
      {
        index: orderedIndexes[0],
        remaining: orderedIndexes.length,
      },
    ];
  }

  const plainItems = orderedIndexes
    .slice(0, visibleCount - 1)
    .map((index) => ({ index }));
  const overlayIndex = orderedIndexes[visibleCount - 1];

  return [
    ...plainItems,
    {
      index: overlayIndex,
      remaining: orderedIndexes.length - (visibleCount - 1),
    },
  ];
};

export const ImageGallery = ({
  className,
  images,
  initialSlide = 0,
  onSlideChange,
  showNavigation = true,
  thumbsPerView = DEFAULT_THUMBS_PER_VIEW,
}: ImageGalleryProps) => {
  const normalizedImages = useMemo(
    () => images.map((image, index) => normalizeImage(image, index)),
    [images],
  );

  const safeInitialSlide = getSafeInitialSlide(
    initialSlide,
    normalizedImages.length,
  );
  const [mainSwiper, setMainSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(safeInitialSlide);

  const instanceId = useId().replace(/:/g, "");
  const prevNavigationClass = `image-gallery-prev-${instanceId}`;
  const nextNavigationClass = `image-gallery-next-${instanceId}`;
  const safeVisibleThumbsCount = Math.max(1, thumbsPerView);
  const previewItems = useMemo(
    () =>
      getPreviewItems(
        activeIndex,
        normalizedImages.length,
        safeVisibleThumbsCount,
      ),
    [activeIndex, normalizedImages.length, safeVisibleThumbsCount],
  );

  if (normalizedImages.length === 0) {
    return <div className={clsx(styles.empty, className)}>Нет изображений</div>;
  }

  return (
    <div className={clsx(styles.root, className)}>
      <div className={styles.main}>
        <Swiper
          className={styles.mainSwiper}
          initialSlide={safeInitialSlide}
          loop={normalizedImages.length > 1}
          modules={[Navigation]}
          navigation={
            showNavigation && normalizedImages.length > 1
              ? {
                  nextEl: `.${nextNavigationClass}`,
                  prevEl: `.${prevNavigationClass}`,
                }
              : false
          }
          onSwiper={setMainSwiper}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
            onSlideChange?.(swiper.realIndex);
          }}
          slidesPerView={1}
          spaceBetween={12}
        >
          {normalizedImages.map((image) => (
            <SwiperSlide key={image.id} className={styles.mainSlide}>
              <img
                alt={image.alt}
                className={styles.mainImage}
                loading="lazy"
                src={image.src}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {showNavigation && normalizedImages.length > 1 && (
          <>
            <button
              aria-label="Предыдущее изображение"
              className={clsx(
                styles.navButton,
                styles.navPrev,
                prevNavigationClass,
              )}
              type="button"
            >
              <span aria-hidden="true">&#8249;</span>
            </button>
            <button
              aria-label="Следующее изображение"
              className={clsx(
                styles.navButton,
                styles.navNext,
                nextNavigationClass,
              )}
              type="button"
            >
              <span aria-hidden="true">&#8250;</span>
            </button>
          </>
        )}
      </div>

      <div className={styles.thumbsColumn}>
        {previewItems.map((item) => {
          const image = normalizedImages[item.index];

          return (
            <button
              key={`thumb-${image.id}`}
              className={clsx(
                styles.thumbButton,
                item.remaining && styles.thumbButtonOverlay,
              )}
              type="button"
              onClick={() => mainSwiper?.slideToLoop(item.index)}
            >
              <img
                alt={image.alt}
                className={styles.thumbImage}
                loading="lazy"
                src={image.src}
              />
              {item.remaining && (
                <span className={styles.overlayCount}>+{item.remaining}</span>
              )}
            </button>
          );
        })}
        {previewItems.length === 0 && (
          <div className={styles.thumbPlaceholder} aria-hidden="true" />
        )}
      </div>
    </div>
  );
};
