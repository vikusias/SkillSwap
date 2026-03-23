import type { Props as SelectProps } from "react-select";

export interface OptionType {
  label: string;
  value: string | number;
}

export type MultiSelectProps = SelectProps<OptionType, boolean> & {
  error?: boolean | string;
  helperText?: string;
};
