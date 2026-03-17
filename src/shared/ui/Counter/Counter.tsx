import clsx from "clsx";

import styles from "./Counter.module.css";
import { formatCounter } from "./formatCounter";
import type { CounterProps } from "./type";

export const Counter = ({
  value,
  max,
  showZero = false,
  className = "",
  ...props
}: CounterProps) => {
  if (!showZero && value === 0) {
    return null;
  }

  return (
    <span className={clsx(styles.counter, className)} {...props}>
      {formatCounter(value, max)}
    </span>
  );
};
