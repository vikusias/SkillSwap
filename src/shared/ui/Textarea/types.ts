import type { ChangeEventHandler, TextareaHTMLAttributes } from "react";

export interface TextareaProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "defaultValue" | "onChange" | "value"
> {
  // Текст над полем.
  label?: string;
  // Подсказка под полем.
  helperText?: string;
  // Ошибка: boolean включает состояние, string задает текст ошибки.
  error?: boolean | string;
  // Показать справа статичную иконку карандаша.
  showEditIcon?: boolean;
  // Controlled-значение.
  value?: string;
  // Стартовое значение для uncontrolled-режима.
  defaultValue?: string;
  // Нативный обработчик изменения.
  onChange?: ChangeEventHandler<HTMLTextAreaElement>;
  // Упрощенный колбэк только со строкой.
  onValueChange?: (value: string) => void;
}
