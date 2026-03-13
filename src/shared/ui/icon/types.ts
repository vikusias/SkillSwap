import * as Icons from "@shared/assets/icons";
import { SVGProps } from "react";

export type IconKey = keyof typeof Icons;

export type IconSize = "s" | "m" | "l" | number;

export const ICON_SIZES: Record<"s" | "m" | "l", number> = {
  s: 20,
  m: 24,
  l: 32,
} as const;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "color"> {
  name: IconKey;
  size: IconSize;
  color?: string;
  ariaLabel?: string;
  className?: string;
}
