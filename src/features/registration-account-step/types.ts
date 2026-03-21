export type RegistrationAccountStepValue = {
  email: string;
  password: string;
};

export type RegistrationAccountStepProps = {
  value: RegistrationAccountStepValue;
  onChange: (patch: Partial<RegistrationAccountStepValue>) => void;
  onNext: () => void;
  onGoogleClick?: () => void;
  onAppleClick?: () => void;
  disabled?: boolean;
  className?: string;
};
