import clsx from "clsx";
import { ChangeEvent, forwardRef, useId, useState } from "react";

import styles from "./checkbox.module.css";
import { CheckboxProps } from "./type";

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (props, ref) => {
    const {
      id,
      label,
      checkboxType = "done",
      disabled = false,
      isChecked,
      defaultChecked = false,
      onChange,
      className,
      ...restProps
    } = props;

    const generatedId = useId();
    const inputId = id ?? generatedId;

    const isControlled = isChecked !== undefined;
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const checked = isControlled ? Boolean(isChecked) : internalChecked;

    const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
      const nextChecked = event.target.checked;

      if (!isControlled) {
        setInternalChecked(nextChecked);
      }

      onChange?.(nextChecked);
    };

    return (
      <label
        className={clsx(
          styles.checkbox,
          checkboxType === "remove" && styles.checkbox_remove,
          disabled && styles.checkbox_disabled,
          className,
        )}
        htmlFor={inputId}
      >
        <input
          {...restProps}
          ref={ref}
          id={inputId}
          className={styles.input}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
        />
        <span className={styles.icon} aria-hidden="true" />
        <span className={styles.text}>{label}</span>
      </label>
    );
  },
);

Checkbox.displayName = "Checkbox";
