import { InputHTMLAttributes } from "react";

export type CheckboxType = "done" | "remove";

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "checked" | "defaultChecked" | "onChange" | "type"
> {
  // Текст справа от чекбокса
  label: string;

  // Визуальный тип отметки: галочка или минус
  checkboxType?: CheckboxType;

  // Блокирует изменение состояния и клики
  disabled?: boolean;

  // Значение для controlled-режима
  isChecked?: boolean;

  // Стартовое значение для uncontrolled-режима
  defaultChecked?: boolean;

  // Колбэк с новым состоянием.
  onChange?: (checked: boolean) => void;
}
