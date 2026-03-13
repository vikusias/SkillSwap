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

  // подразумевается, что leftIcon и rightIcon будут передаваться элементом <Icon />
  // c заданными параметрами

  leftIcon?: ReactElement;
  rightIcon?: ReactElement;
  isLoading?: boolean;
}
