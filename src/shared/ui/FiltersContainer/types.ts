import type { ReactNode } from "react";

export interface ActiveFilter {
  label: string;
  onRemove: () => void;
  isReset?: boolean;
}

export interface FiltersContainerProps {
  children: ReactNode;
  title?: string;
  onReset?: () => void;
  resetLabel?: string;
  activeFilters?: ActiveFilter[];
}
