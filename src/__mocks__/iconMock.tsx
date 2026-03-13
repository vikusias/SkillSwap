import { FC } from "react";

export const Icon: FC<{
  name: string;
  size?: string | number;
  fill?: string;
  className?: string;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
}> = ({ name, size, fill, "aria-hidden": ariaHidden }) => (
  <svg
    data-testid="icon"
    data-name={name}
    data-size={String(size)}
    fill={fill}
    aria-hidden={ariaHidden}
  />
);
