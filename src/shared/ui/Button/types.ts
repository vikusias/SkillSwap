import { ReactElement, ReactNode } from "react";

export interface ButtonProps {
  children: ReactNode;
  type: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "tertiary";
  size?: "small" | "large" | "full";
  disabled?: boolean;
  onClick?: () => void;
  onSumbit?: () => void;
  onReset?: () => void;
  leftIcon?: ReactElement;
  rightIcon?: ReactElement;
  isLoading?: boolean;
}