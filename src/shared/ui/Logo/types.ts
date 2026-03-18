export type LogoSize = "s" | "m" | "l" | number;
export type LogoVariant = "default" | "monochrome" | "inverted";

export interface LogoProps {
  size?: LogoSize;
  fill?: string;
  className?: string;
  variant?: LogoVariant;
  withText?: boolean;
}
