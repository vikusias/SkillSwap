import { clsx } from "clsx";

import styles from "./RegistrationProgress.module.css";
import type { RegistrationProgressProps } from "./type";
import { useRegistrationProgress } from "./useRegistrationProgress";

export const RegistrationProgress = ({
  currentStep,
  totalSteps,
  formatMessage,
  className,
}: RegistrationProgressProps) => {
  const data = useRegistrationProgress({
    currentStep,
    totalSteps,
    formatMessage,
  });

  if (!data) return null;

  const { safeCurrent, totalSteps: total, message, steps } = data;

  const labelId = "registration-progress-label";

  return (
    <div
      className={clsx(styles.root, className)}
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={safeCurrent}
      aria-labelledby={labelId}
    >
      {/* текст */}
      <div id={labelId} className={styles.text}>
        {message}
      </div>

      {/* полоски */}
      <ol className={styles.list}>
        {steps.map((item) => (
          <li key={item.step} className={styles.item}>
            <span className={clsx(styles.bar, styles[item.state])} />
            <span className={styles.visuallyHidden}>{item.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
};
