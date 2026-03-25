import clsx from "clsx";
import { FC } from "react";

import styles from "./Button.module.css";
import { ButtonProps } from "./types";
import { Loader } from "../loader";

export const Button: FC<ButtonProps> = ({
  children,
  type = "button",
  variant = "primary",
  size = "small",
  disabled = false,
  className,
  leftIcon,
  rightIcon,
  isLoading,
  ...restProps
}) => (
  <button
    className={clsx(
      styles.button,
      styles[size],
      {
        [styles.primary]: variant === "primary",
        [styles.secondary]: variant === "secondary",
        [styles.tertiary]: variant === "tertiary",
        [styles.disabled]: disabled || Boolean(isLoading),
      },
      className,
    )}
    type={type}
    disabled={disabled || Boolean(isLoading)}
    aria-busy={isLoading || undefined}
    {...restProps}
  >
    {isLoading ? (
      <Loader size="sm" className={styles.loader} />
    ) : (
      <>
        {leftIcon && leftIcon}
        {children}
        {rightIcon && rightIcon}
      </>
    )}
  </button>
);
