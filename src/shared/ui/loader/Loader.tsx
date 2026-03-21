import LogoIcon from "@shared/assets/icons/Logo.svg?react";

import styles from "./Loader.module.css";
import type { LoaderProps, LoaderSize } from "./type";

const SIZE_MAP: Record<LoaderSize, number> = {
  sm: 32,
  md: 48,
  lg: 64,
};

export const Loader = ({ size = "md", className }: LoaderProps) => {
  const iconSize = SIZE_MAP[size];

  return (
    <div
      className={`${styles.loader} ${className ?? ""}`.trim()}
      role="status"
      aria-label="Загрузка..."
      data-testid={'loader'}
    >
      <LogoIcon width={iconSize} height={iconSize} />
    </div>
  );
};
