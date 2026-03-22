import { Cross } from "@shared/assets/icons";
import clsx from "clsx";
import { FC } from "react";

import { ActiveFilter } from "../FiltersContainer";

import styles from "./ActiveFiltersBar.module.css";

type ActiveFilterBarProps = {
  activeFilters: ActiveFilter[];
};

const FilterRemoveIcon: FC = () => (
  <Cross className={styles.filterIcon} aria-hidden="true" focusable="false" />
);

const getFilterAriaLabel = ({ label, isReset }: ActiveFilter): string =>
  isReset ? label : `Удалить фильтр ${label}`;

export const ActiveFiltersBar: FC<ActiveFilterBarProps> = ({
  activeFilters,
}) => {
  const hasActiveFilters = Boolean(activeFilters?.length);

  return (
    <div className={styles.container}>
      {hasActiveFilters && (
        <ul className={styles.activeFilters} aria-label="Активные фильтры">
          {activeFilters?.map((filter) => (
            <li
              key={filter.id}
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
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
