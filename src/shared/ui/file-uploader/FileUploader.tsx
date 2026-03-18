import { FC, useCallback, useRef, KeyboardEvent } from "react";

import styles from "./FileUploader.module.css";
import { FileUploaderProps } from "./type";

export const FileUploader: FC<FileUploaderProps> = ({
  children,
  onFileSelect,
  accept,
  maxSizeMb,
  disabled = false,
  className = "",
  style,
  ariaLabel = "Загрузить файл",
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // Сброс input
  const resetInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  // Выбор файла
  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];

      if (!file) return;

      if (maxSizeMb) {
        // Перевод байт в мегабайты
        const fileSizeMb = file.size / (1024 * 1024);

        if (fileSizeMb > maxSizeMb) {
          resetInput();
          return;
        }
      }

      onFileSelect(file);
      resetInput();
    },
    [onFileSelect, maxSizeMb],
  );

  const handleClick = () => {
    if (!disabled && inputRef.current) {
      inputRef.current.click();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className={`${styles.wrapper} ${className}`}
      style={style}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      aria-disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <input
        ref={inputRef}
        type="file"
        className={styles.hiddenInput}
        onChange={handleFileChange}
        accept={accept}
        disabled={disabled}
        tabIndex={-1}
      />
      {children}
    </div>
  );
};
