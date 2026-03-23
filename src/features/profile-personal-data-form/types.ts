import { OptionType } from "@shared/ui";

export interface ProfilePersonalDataValue {
  email: string;
  name: string;
  birthDate: string;
  gender: string;
  city: string;
  about: string;
  avatarFile: File | null;
  avatarPreview: string | null;
}

export interface ProfilePersonalDataFormProps {
  value: ProfilePersonalDataValue;
  genderOptions: OptionType[];
  cityOptions: OptionType[];
  className?: string;
  disabled?: boolean;
  isSaveDisabled?: boolean;
  onChange: (patch: Partial<ProfilePersonalDataValue>) => void;
  onSubmit?: () => void;
  onChangePasswordClick?: () => void;
}
