import { iconMap, type IconName } from "@shared/assets/icons";

interface IconProps {
  name: IconName;
  size?: number;
  fill?: string;
  className?: string;
}

export const Icon = ({ name, size = 24, fill, className }: IconProps) => {
  const SvgComponent = iconMap[name];

  return (
    <SvgComponent
      width={size}
      height={size}
      style={fill ? { color: fill } : undefined}
      className={className}
      aria-hidden="true"
    />
  );
};
