export type Option = {
  label: string;
  value: string;
};

export type SubcategoryOption = {
  label: string;
  value: string;
  categoryId: string;
};

export type RegistrationProfileStepValue = {
  avatarFile: File | null;
  avatarPreview: string | null;
  name: string;
  birthDate: string;
  gender: string;
  city: string;
  learnCategory: string[];
  learnSubcategory: string[];
};

export type RegistrationProfileStepProps = {
  value: RegistrationProfileStepValue;
  onChange: (
    patch: Partial<RegistrationProfileStepValue>,
  ) => void;
  onBack: () => void;
  onNext: () => void;
  genderOptions: Option[];
  cityOptions: Option[];
  categoryOptions: Option[];
  subcategoryOptions: SubcategoryOption[];
  disabled?: boolean;
};