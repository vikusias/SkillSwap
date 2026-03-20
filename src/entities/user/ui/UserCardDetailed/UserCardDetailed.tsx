import { Avatar, ImageGallery, SkillTag, Typography } from "@shared/ui";
import type { SkillTagProps } from "@shared/ui/SkillTag";
import clsx from "clsx";
import { ReactNode, useMemo } from "react";
import { User } from "../../model/types";
import styles from "./UserCardDetailed.module.css";

// ---------- Вспомогательные функции ----------
const getAgeLabel = (age?: number | null): string => {
  if (age == null) return "";
  const remainderByTen = age % 10;
  const remainderByHundred = age % 100;
  if (remainderByTen === 1 && remainderByHundred !== 11) return `${age} год`;
  if (
    remainderByTen >= 2 &&
    remainderByTen <= 4 &&
    (remainderByHundred < 12 || remainderByHundred > 14)
  ) {
    return `${age} года`;
  }
  return `${age} лет`;
};

const getMetaText = (city?: string, age?: number | null): string => {
  const parts = [city?.trim(), getAgeLabel(age)].filter(Boolean);
  return parts.join(", ");
};

const normalizeImages = (
  images: User["images"],
): Array<{ src: string; alt?: string; id?: number | string }> => {
  if (!images) return [];
  return images.map((img, idx) =>
    typeof img === "string"
      ? { src: img, alt: `Изображение ${idx + 1}`, id: idx }
      : {
          src: img.src,
          alt: img.alt ?? `Изображение ${idx + 1}`,
          id: img.id ?? idx,
        },
  );
};

// ---------- Типизация цветов ----------
type SkillColor = SkillTagProps["color"]; // "yellow" | "blue" | "green" | "purple" | "pink" | "orange" | "gray"

const VALID_SKILL_COLORS: SkillColor[] = [
  "yellow",
  "blue",
  "green",
  "purple",
  "pink",
  "orange",
  "gray",
];

const isSkillColor = (color: string): color is SkillColor => {
  return VALID_SKILL_COLORS.includes(color as SkillColor);
};

const FALLBACK_LEARNING_COLORS: SkillColor[] = [
  "blue",
  "green",
  "purple",
  "pink",
  "orange",
  "gray",
];

const getLearningSkillColor = (
  index: number,
  customColor?: string,
): SkillColor => {
  if (customColor && isSkillColor(customColor)) return customColor;
  return FALLBACK_LEARNING_COLORS[index % FALLBACK_LEARNING_COLORS.length];
};

// ---------- Пропсы ----------
export interface UserCardDetailedProps {
  data: User;
  footer?: ReactNode;
  className?: string;
}

// ---------- Компонент ----------
export const UserCardDetailed = ({
  data,
  footer,
  className,
}: UserCardDetailedProps) => {
  const metaText = getMetaText(data.city, data.age);
  const normalizedImages = useMemo(
    () => normalizeImages(data.images),
    [data.images],
  );

  const teachSkillColor: SkillColor =
    data.teachSkill?.color && isSkillColor(data.teachSkill.color)
      ? data.teachSkill.color
      : "yellow";

  return (
    <article className={clsx(styles.root, className)}>
      <div className={styles.left}>
        <div className={styles.header}>
          <Avatar
            src={data.avatarSrc ?? undefined}
            alt={`Аватар пользователя ${data.name}`}
            size={100}
            className={styles.avatar}
          />
          <div className={styles.identity}>
            <Typography as="h2" variant="h2" className={styles.name}>
              {data.name}
            </Typography>
            {metaText && (
              <Typography
                as="p"
                variant="caption"
                color="secondary"
                className={styles.meta}
              >
                {metaText}
              </Typography>
            )}
          </div>
        </div>

        {data.bio && (
          <div className={styles.section}>
            <Typography as="h4" variant="h4">
              О себе
            </Typography>
            <Typography
              as="p"
              variant="body1"
              color="primary"
              className={styles.bio}
            >
              {data.bio}
            </Typography>
          </div>
        )}

        <div className={styles.section}>
          <Typography as="h4" variant="h4">
            Может научить
          </Typography>
          {data.teachSkill ? (
            <SkillTag
              label={data.teachSkill.label}
              color={teachSkillColor}
              className={styles.teachTag}
            />
          ) : (
            <Typography
              variant="caption"
              color="tertiary"
              className={styles.emptyText}
            >
              Навык не указан
            </Typography>
          )}
        </div>

        <div className={styles.section}>
          <Typography as="h4" variant="h4">
            Хочет научиться
          </Typography>
          {data.learningSkills && data.learningSkills.length > 0 ? (
            <div className={styles.skillsList}>
              {data.learningSkills.map((skill, index) => (
                <SkillTag
                  key={skill.id}
                  label={skill.label}
                  color={getLearningSkillColor(index, skill.color)}
                />
              ))}
            </div>
          ) : (
            <Typography
              variant="caption"
              color="tertiary"
              className={styles.emptyText}
            >
              Интересы не указаны
            </Typography>
          )}
        </div>
      </div>

      <div className={styles.right}>
        <ImageGallery
          images={normalizedImages}
          showNavigation={normalizedImages.length > 1}
          thumbsPerView={3}
          className={styles.gallery}
        />
      </div>

      {footer && <div className={styles.footer}>{footer}</div>}
    </article>
  );
};
