import { Icon } from "@shared/ui/icon/Icon";
import clsx from "clsx";
import { FC } from "react";
import { Link, useInRouterContext } from "react-router-dom";

import styles from "./Logo.module.css";
import { LogoProps } from "./types";

const DEFAULT_SIZE = 40;

export const Logo: FC<LogoProps> = ({
  size = DEFAULT_SIZE,
  fill,
  className,
  variant = "default",
  withText = false,
}) => {
  const isInRouterContext = useInRouterContext();
  const resolvedFill =
    fill ??
    (variant === "monochrome" || variant === "inverted"
      ? "currentColor"
      : undefined);

  if (!isInRouterContext) {
    return (
      <a
        href="/"
        className={clsx(styles.root, styles[variant], className)}
        aria-label="Логотип SkillSwap"
        role="img"
      >
        <Icon name="Logo" size={size} color={resolvedFill} aria-hidden />
        {withText && <span className={styles.text}>SkillSwap</span>}
      </a>
    );
  }

  return (
    <Link
      to="/"
      className={clsx(styles.root, styles[variant], className)}
      aria-label="Логотип SkillSwap"
      role="img"
    >
      <Icon name="Logo" size={size} color={resolvedFill} aria-hidden />
      {withText && <span className={styles.text}>SkillSwap</span>}
    </Link>
  );
};
