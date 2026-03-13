import crossIcon from "@shared/assets/icons/cross.svg";
import eyeSlashIcon from "@shared/assets/icons/eye-slash.svg";
import eyeIcon from "@shared/assets/icons/eye.svg";
import clsx from "clsx";
import {
  ChangeEvent,
  ForwardedRef,
  MouseEvent,
  ReactNode,
  forwardRef,
  useId,
  useRef,
  useState,
} from "react";

import styles from "./Input.module.css";
import { InputProps } from "./types";

const setInputRef = (
  ref: ForwardedRef<HTMLInputElement>,
  node: HTMLInputElement | null,
): void => {
  if (typeof ref === "function") {
    ref(node);
    return;
  }

  if (ref) {
    ref.current = node;
  }
};

// Обрабатываем иконки которые пришли (Строка или JSX)
const renderIcon = (icon: ReactNode): ReactNode => {
  if (typeof icon === "string") {
    return (
      <img className={styles.iconImage} src={icon} alt="" aria-hidden="true" />
    );
  }

  return icon;
};

export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    id,
    label,
    helperText,
    error = false,
    leftIcon,
    rightIcon,
    variant = "default",
    clearable = false,
    type = "text",
    value,
    defaultValue = "",
    onChange,
    onValueChange,
    disabled = false,
    className,
    "aria-describedby": ariaDescribedBy,
    ...restProps
  } = props;

  const generatedId = useId();
  const inputId = id ?? generatedId;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const hasError = Boolean(error);
  const errorText = typeof error === "string" ? error : undefined;
  const infoText = errorText ?? helperText;
  const infoId = infoText ? `${inputId}-description` : undefined;
  const describedBy =
    [ariaDescribedBy, infoId].filter(Boolean).join(" ") || undefined;

  const currentValue = isControlled ? (value ?? "") : internalValue;
  const isPasswordInput = type === "password";
  const resolvedType = isPasswordInput && isPasswordVisible ? "text" : type;

  const showClearButton =
    !disabled && clearable && !isPasswordInput && currentValue.length > 0;

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    if (!isControlled) {
      setInternalValue(event.target.value);
    }

    onChange?.(event);
    onValueChange?.(event.target.value);
  };

  const handleClear = (event: MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();

    const node = inputRef.current;
    if (!node) {
      if (!isControlled) {
        setInternalValue("");
      }
      onValueChange?.("");
      return;
    }

    const nativeValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    )?.set;

    nativeValueSetter?.call(node, "");
    node.dispatchEvent(new Event("input", { bubbles: true }));
    node.focus();
  };

  const handleTogglePassword = (): void => {
    setIsPasswordVisible((prevState) => !prevState);
  };

  return (
    <div className={clsx(styles.root, className)}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}

      <div
        className={clsx(
          styles.control,
          styles[`variant-${variant}`],
          hasError && styles.controlError,
          disabled && styles.controlDisabled,
        )}
      >
        {leftIcon && (
          <span
            className={clsx(styles.iconSlot, styles.leftSlot)}
            aria-hidden="true"
          >
            {renderIcon(leftIcon)}
          </span>
        )}

        <input
          {...restProps}
          ref={(node) => {
            inputRef.current = node;
            setInputRef(ref, node);
          }}
          id={inputId}
          className={styles.input}
          type={resolvedType}
          value={currentValue}
          onChange={handleChange}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
        />

        {isPasswordInput && (
          <button
            type="button"
            className={styles.actionButton}
            onClick={handleTogglePassword}
            aria-label={isPasswordVisible ? "Скрыть пароль" : "Показать пароль"}
          >
            <img
              className={styles.iconImage}
              src={isPasswordVisible ? eyeSlashIcon : eyeIcon}
              alt=""
              aria-hidden="true"
            />
          </button>
        )}

        {!isPasswordInput && showClearButton && (
          <button
            type="button"
            className={styles.actionButton}
            onClick={handleClear}
            aria-label="Очистить поле"
          >
            <img
              className={styles.iconImage}
              src={crossIcon}
              alt=""
              aria-hidden="true"
            />
          </button>
        )}

        {!isPasswordInput && !showClearButton && rightIcon && (
          <span
            className={clsx(styles.iconSlot, styles.rightSlot)}
            aria-hidden="true"
          >
            {renderIcon(rightIcon)}
          </span>
        )}
      </div>

      {infoText && (
        <p
          id={infoId}
          className={clsx(
            styles.message,
            hasError ? styles.errorText : styles.helperText,
          )}
        >
          {infoText}
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";
