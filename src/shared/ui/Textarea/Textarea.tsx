import editIcon from "@shared/assets/icons/edit.svg";
import clsx from "clsx";
import { forwardRef, useId, useState } from "react";
import type { ChangeEvent } from "react";

import styles from "./Textarea.module.css";
import type { TextareaProps } from "./types";

const normalizeStringValue = (value: unknown): string => {
  if (typeof value === "string") {
    return value;
  }

  if (typeof value === "number") {
    return String(value);
  }

  return "";
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      defaultValue = "",
      disabled,
      error,
      helperText,
      id,
      label,
      maxLength,
      onChange,
      onValueChange,
      showEditIcon = false,
      value,
      ...restProps
    },
    ref,
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState(
      normalizeStringValue(defaultValue),
    );

    const textareaValue = isControlled
      ? normalizeStringValue(value)
      : internalValue;

    const hasError = Boolean(error);
    const errorText = typeof error === "string" ? error : undefined;
    const descriptionText = errorText ?? helperText;

    const descriptionId = descriptionText
      ? `${textareaId}-description`
      : undefined;
    const counterId =
      typeof maxLength === "number" ? `${textareaId}-counter` : undefined;
    const describedBy =
      [descriptionId, counterId].filter(Boolean).join(" ") || undefined;

    const currentLength = textareaValue.length;
    const isCounterExceeded =
      typeof maxLength === "number" && currentLength > maxLength;

    const handleChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
      const nextValue = event.target.value;

      if (!isControlled) {
        setInternalValue(nextValue);
      }

      onChange?.(event);
      onValueChange?.(nextValue);
    };

    return (
      <div className={clsx(styles.root, className)}>
        {label && (
          <label className={styles.label} htmlFor={textareaId}>
            {label}
          </label>
        )}

        <div className={styles.control}>
          <textarea
            {...restProps}
            ref={ref}
            id={textareaId}
            value={textareaValue}
            disabled={disabled}
            onChange={handleChange}
            className={clsx(
              styles.textarea,
              showEditIcon && styles.textareaWithIcon,
              hasError && styles.textareaError,
            )}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
          />

          {showEditIcon && (
            <span className={styles.editIcon} aria-hidden="true">
              <img src={editIcon} alt="" />
            </span>
          )}
        </div>

        {(descriptionText || typeof maxLength === "number") && (
          <div className={styles.footer}>
            {descriptionText && (
              <span
                id={descriptionId}
                className={clsx(
                  styles.description,
                  hasError && styles.errorText,
                )}
              >
                {descriptionText}
              </span>
            )}

            {typeof maxLength === "number" && (
              <span
                id={counterId}
                className={clsx(
                  styles.counter,
                  isCounterExceeded && styles.counterError,
                )}
              >
                {currentLength} / {maxLength}
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
