import { Locale } from "date-fns";

export interface DatePickerProps {
  value: Date | null;
  onChange: (date: Date | null) => void;

  label?: string;
  helperText?: string;
  error?: boolean | string;
  placeholder?: string;
  disabled?: boolean;

  minDate?: Date;
  maxDate?: Date;

  locale?: Locale;
  dateFormat?: string;

  className?: string;
  id?: string;
  name?: string;
  required?: boolean;

  clearable?: boolean;
  closeOnScroll?: boolean;
}
