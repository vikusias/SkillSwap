export type RegistrationProgressProps = {
  currentStep: number;
  totalSteps: number;
  formatMessage?: (current: number, total: number) => string;
  className?: string;
};

export type StepState = "completed" | "active" | "future";

export type StepItem = {
  step: number;
  state: StepState;
  label: string;
};
