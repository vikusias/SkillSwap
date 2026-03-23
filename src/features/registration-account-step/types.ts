export type RegistrationAccountStepValue = {
  email: string;
  password: string;
};

export type RegistrationAccountStepErrors = Partial<
  Record<keyof RegistrationAccountStepValue, string>
>;

export type RegistrationAccountStepProps = {
  value: RegistrationAccountStepValue;
  errors?: RegistrationAccountStepErrors;
  onChange: (patch: Partial<RegistrationAccountStepValue>) => void;
  onNext: () => void;
  onGoogleClick?: () => void;
  onAppleClick?: () => void;
  disabled?: boolean;
  className?: string;
};
