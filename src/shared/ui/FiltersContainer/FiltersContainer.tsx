import { Cross } from "@shared/assets/icons";
import type { FC } from "react";

import { Typography } from "../Typography/Typography";

import styles from "./FiltersContainer.module.css";
import type { FiltersContainerProps } from "./types";

const DEFAULT_RESET_LABEL = "Сбросить";

const FilterRemoveIcon: FC = () => (
  <Cross className={styles.filterIcon} aria-hidden="true" focusable="false" />
);

export const FiltersContainer: FC<FiltersContainerProps> = ({
  children,
  title,
  onReset,
  resetLabel = DEFAULT_RESET_LABEL,
  activeFilters,
}) => {
  const hasHeader = Boolean(title) || Boolean(onReset);
  const hasActiveFilters = Boolean(activeFilters?.length);
  const hasResetButton = Boolean(onReset) && hasActiveFilters;

  return (
    <section className={styles.filtersContainer}>
      {hasHeader && (
        <div className={styles.header}>
          {title ? (
            <Typography
              as="h2"
              variant="h3"
              className={styles.title}
              bold={true}
            >
              {title}
            </Typography>
          ) : (
            <span className={styles.title} />
          )}

          {hasActiveFilters && (
            <Typography
              as="h2"
              variant="h3"
              className={styles.title}
              bold={true}
            >
              ({activeFilters?.length})
            </Typography>
          )}

          {hasResetButton && (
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

      <div className={styles.filtersContent}>{children}</div>
    </section>
  );
};
