import clsx from "clsx";
import { FC } from "react";

import styles from "./Button.module.css";
import { ButtonProps } from "./types";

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
        [styles.disabled]: disabled,
      },
      className,
    )}
    type={type}
    disabled={disabled}
    {...restProps}
  >
    {isLoading ? (
      <p>здесь должен быть лоадер</p>
    ) : (
      <>
        {leftIcon && leftIcon}
        {children}
        {rightIcon && rightIcon}
      </>
    )}
  </button>
);
