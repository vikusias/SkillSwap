export type Option = {
  label: string;
  value: string;
};

export type SubcategoryOption = {
  label: string;
  value: string;
  categoryId: string;
};

export type RegistrationSkillStepValue = {
  skillName: string;
  teachCategory: string;
  teachSubcategory: string;
  description: string;
  files: File[];
};

export type RegistrationSkillStepErrors = Partial<
  Record<
    "skillName" | "teachCategory" | "teachSubcategory" | "description",
    string
  >
>;

export type RegistrationSkillStepProps = {
  value: RegistrationSkillStepValue;
  errors?: RegistrationSkillStepErrors;
  onChange: (patch: Partial<RegistrationSkillStepValue>) => void;
  onBack: () => void;
  onNext: () => void;
  nextLabel?: string;
  categoryOptions: Option[];
  subcategoryOptions: SubcategoryOption[];
  disabled?: boolean;
};
