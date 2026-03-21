import type { RegistrationProgressProps, StepItem, StepState } from "./type";

export const useRegistrationProgress = ({
  currentStep,
  totalSteps,
  formatMessage,
}: RegistrationProgressProps) => {
  // не рендерим если шагов нет
  if (totalSteps <= 0) {
    return null;
  }

  // нормализация
  let safeCurrent = currentStep;

  if (currentStep < 1) {
    safeCurrent = 1;
  }

  if (currentStep > totalSteps) {
    safeCurrent = totalSteps;
  }

  // текст
  const message =
    formatMessage?.(safeCurrent, totalSteps) ??
    `Шаг ${safeCurrent} из ${totalSteps}`;

  // шаги
  const steps: StepItem[] = Array.from({ length: totalSteps }).map((_, i) => {
    const step = i + 1;

    let state: StepState = "future";

    if (step < safeCurrent) state = "completed";
    else if (step === safeCurrent) state = "active";

    return {
      step,
      state,
      label:
        state === "completed"
          ? `Шаг ${step} завершён`
          : state === "active"
            ? `Шаг ${step} активен`
            : `Шаг ${step} ожидает`,
    };
  });

  return {
    safeCurrent,
    totalSteps,
    message,
    steps,
  };
};
