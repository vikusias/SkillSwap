import { Icon } from "@shared/ui/Icon";
import clsx from "clsx";
import { FC } from "react";

import styles from "./Logo.module.css";

type LogoSize = "s" | "m" | "l" | number;
type LogoVariant = "default" | "monochrome" | "inverted";

interface LogoProps {
  size?: LogoSize;
  fill?: string;
  className?: string;
  variant?: LogoVariant;
  withText?: boolean;
}

const DEFAULT_SIZE = 40;

export const Logo: FC<LogoProps> = ({
  size = DEFAULT_SIZE,
  fill,
  className,
  variant = "default",
  withText = false,
}) => {
  const resolvedFill =
    fill ??
    (variant === "monochrome" || variant === "inverted"
      ? "currentColor"
      : undefined);

  return (
    <div
      className={clsx(styles.root, styles[variant], className)}
      aria-label="Логотип SkillSwap"
      role="img"
    >
      <Icon name="logo" size={size} fill={resolvedFill} aria-hidden />
      {withText && <span className={styles.text}>SkillSwap</span>}
    </div>
  );
};
