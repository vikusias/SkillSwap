import { ChangeEventHandler, InputHTMLAttributes, ReactNode } from "react";

export type InputVariant = "default" | "search";

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "defaultValue" | "onChange" | "size" | "value"
> {
  // Текст лейбла над полем ввода.
  label?: string;

  // Подсказка под полем, если нет ошибки.
  helperText?: string;

  // Ошибка: `true` включает состояние ошибки, строка также показывает текст ошибки.
  error?: boolean | string;

  // Статичный контент слева (иконка или любой React-узел).
  leftIcon?: ReactNode;

  // Статичный контент справа, если нет кнопки пароля/очистки.
  rightIcon?: ReactNode;

  // Визуальный вариант компонента.
  variant?: InputVariant;

  // Показывает кнопку очистки, когда в поле есть значение.
  clearable?: boolean;

  // Значение в управляемом (controlled) режиме.
  value?: string;

  // Начальное значение в неуправляемом (uncontrolled) режиме.
  defaultValue?: string;

  // Нативный обработчик изменения значения.
  onChange?: ChangeEventHandler<HTMLInputElement>;

  // Удобный колбэк, который возвращает только строку значения.
  onValueChange?: (value: string) => void;
}
