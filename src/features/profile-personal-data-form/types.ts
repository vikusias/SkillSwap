import { OptionType } from "@shared/ui";

export interface ProfilePersonalDataValue {
  email: string;
  name: string;
  birthDate: Date | null;
  gender: string;
  city: string;
  about: string;
  avatarFile: File | null;
  avatarPreview: string | null;
}

export type ProfilePersonalDataErrors = Partial<
  Record<"email" | "name" | "birthDate" | "gender" | "city", string>
>;

export interface ProfilePersonalDataFormProps {
  value: ProfilePersonalDataValue;
  errors?: ProfilePersonalDataErrors;
  genderOptions: OptionType[];
  cityOptions: OptionType[];
  className?: string;
  disabled?: boolean;
  isSaveDisabled?: boolean;
  saveMessage?: string;
  onChange: (patch: Partial<ProfilePersonalDataValue>) => void;
  onSubmit?: () => void;
  onChangePasswordClick?: () => void;
  isPasswordEditVisible?: boolean;
  passwordValue?: string;
  onPasswordValueChange?: (nextPassword: string) => void;
}
