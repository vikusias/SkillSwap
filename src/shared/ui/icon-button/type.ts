import { type IconKey as IconName } from "@shared/ui/icon/types";

export type IconButtonSize = "s" | "m" | "l" | number;

export interface IconButtonProps {
  icon: IconName;
  activeIcon?: IconName;
  isActive?: boolean;
  size?: IconButtonSize;
  withBg?: boolean;
  withDot?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  "aria-label"?: string;
}
