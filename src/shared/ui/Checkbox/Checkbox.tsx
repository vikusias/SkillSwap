import clsx from "clsx";
import { ChangeEvent, forwardRef, useId, useState } from "react";

import { Icon } from "../icon/Icon";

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

    const getIconName = ():
      | "CheckboxEmpty"
      | "CheckboxDone"
      | "CheckboxRemove" => {
      if (!checked) {
        return "CheckboxEmpty";
      }

      return checkboxType === "remove" ? "CheckboxRemove" : "CheckboxDone";
    };

    return (
      <label
        className={clsx(
          styles.checkbox,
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
        <Icon name={getIconName()} size={24} className={styles.icon} />
        <span className={styles.text}>{label}</span>
      </label>
    );
  },
);

Checkbox.displayName = "Checkbox";
