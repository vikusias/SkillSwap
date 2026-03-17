import { ButtonHTMLAttributes, ReactElement, ReactNode } from "react";

export interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "size" | "onSubmit" | "onReset"
> {
  variant?: "primary" | "secondary" | "tertiary";
  size?: "small" | "large" | "full";
  children: ReactNode;

  // подразумевается, что leftIcon и rightIcon будут передаваться элементом <Icon />
  // c заданными параметрами

  leftIcon?: ReactElement;
  rightIcon?: ReactElement;
  isLoading?: boolean;
}
