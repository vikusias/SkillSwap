import styles from "./Counter.module.css"
import type { CounterProps } from "./type"
import { formatCounter } from "./formatCounter"

export const Counter = ({
  value,
  max = 9999,//можно ограничить максимально показываемые уведомления (например 99)
  showZero = false,
  className = "",
}: CounterProps) => {

    if (!showZero && value === 0) {
    return null
  }

  return (
    <span className={`${styles.counter} ${className}`}>
      {formatCounter(value, max)}
    </span>
  )
}