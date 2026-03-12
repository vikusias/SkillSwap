import { Icon } from "@shared/ui/Icon/Icon";
import clsx from "clsx";

import styles from "./IconButton.module.css";
import { type IconButtonProps, type IconButtonSize } from "./type";

const SIZE_MAP: Record<"s" | "m" | "l", number> = {
  s: 16,
  m: 24,
  l: 32,
};

const resolveSize = (size: IconButtonSize): number => {
  if (typeof size === "number") return size;
  return SIZE_MAP[size];
};

export const IconButton = ({
  icon,
  activeIcon,
  isActive = false,
  size = "m",
  withBg = false,
  withDot = false,
  disabled = false,
  className,
  onClick,
  "aria-label": ariaLabel,
}: IconButtonProps) => {
  const pixelSize = resolveSize(size);
  const currentIcon = isActive && activeIcon ? activeIcon : icon;
  const fillColor = isActive
    ? "var(--color-brand-green)"
    : "var(--color-neutral-text-primary)";

  return (
    <button
      type="button"
      className={clsx(
        styles.button,
        withBg && styles.withBg,
        isActive && styles.active,
        disabled && styles.disabled,
        className,
      )}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={isActive}
    >
      <Icon name={currentIcon} size={pixelSize} fill={fillColor} />
      {withDot && <span className={styles.dot} aria-hidden="true" />}
    </button>
  );
};
