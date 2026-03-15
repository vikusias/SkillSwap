import { Cross } from "@shared/assets/icons";
import clsx from "clsx";
import type { FC } from "react";

import { Typography } from "../Typography/Typography";

import styles from "./FiltersContainer.module.css";
import type { ActiveFilter, FiltersContainerProps } from "./types";

const DEFAULT_RESET_LABEL = "Сбросить";

const FilterRemoveIcon: FC = () => (
  <Cross className={styles.filterIcon} aria-hidden="true" focusable="false" />
);

const getFilterAriaLabel = ({ label, isReset }: ActiveFilter): string =>
  isReset ? label : `Удалить фильтр ${label}`;

export const FiltersContainer: FC<FiltersContainerProps> = ({
  children,
  title,
  onReset,
  resetLabel = DEFAULT_RESET_LABEL,
  activeFilters,
}) => {
  const hasHeader = Boolean(title) || Boolean(onReset);
  const hasActiveFilters = Boolean(activeFilters?.length);

  return (
    <section className={styles.filtersContainer}>
      {hasHeader && (
        <div className={styles.header}>
          {title ? (
            <Typography as="h2" variant="h3" className={styles.title}>
              {title}
            </Typography>
          ) : (
            <span className={styles.title} />
          )}

          {onReset && (
            <button
              type="button"
              className={styles.resetButton}
              onClick={onReset}
            >
              <span>{resetLabel}</span>
              <FilterRemoveIcon />
            </button>
          )}
        </div>
      )}

      {hasActiveFilters && (
        <div className={styles.activeFilters} aria-label="Активные фильтры">
          {activeFilters?.map((filter) => (
            <div
              key={`${filter.label}-${filter.isReset ? "reset" : "default"}`}
              className={clsx(
                styles.filterChip,
                filter.isReset && styles.resetFilter,
              )}
            >
              <span>{filter.label}</span>
              <button
                type="button"
                className={styles.filterAction}
                onClick={filter.onRemove}
                aria-label={getFilterAriaLabel(filter)}
              >
                <FilterRemoveIcon />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className={styles.filtersContent}>{children}</div>
    </section>
  );
};
