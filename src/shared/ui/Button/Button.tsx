import clsx from "clsx";
import { FC } from "react";

import styles from "./Button.module.css";
import { ButtonProps } from "./types";

export const Button: FC<ButtonProps> = ({
  children,
  type,
  variant = "primary",
  size = "small",
  disabled,
  onClick,
  onSumbit,
  onReset,
  leftIcon,
  rightIcon,
  isLoading,
}) => (
  <button
    className={clsx(styles.button, styles[size], {
      [styles.primary]: variant === "primary",
      [styles.secondary]: variant === "secondary",
      [styles.tertiary]: variant === "tertiary",
      [styles.disabled]: disabled,
    })}
    type={type}
    onClick={onClick}
    onSubmit={onSumbit}
    onReset={onReset}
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
