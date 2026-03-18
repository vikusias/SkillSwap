import { FC, useCallback, useRef, KeyboardEvent } from "react";

import styles from "./FileUploader.module.css";
import { FileUploaderProps } from "./type";

export const FileUploader: FC<FileUploaderProps> = ({
  children,
  onFileSelect,
  onFilesSelect,
  accept,
  multiple = false,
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

  const getValidFiles = useCallback(
    (fileList: FileList | null): File[] => {
      const files = Array.from(fileList ?? []);

      if (!maxSizeMb) {
        return files;
      }

      return files.filter((file) => file.size / (1024 * 1024) <= maxSizeMb);
    },
    [maxSizeMb],
  );

  // Выбор файла
  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const validFiles = getValidFiles(event.target.files);

      if (validFiles.length === 0) {
        resetInput();
        return;
      }

      if (multiple) {
        onFilesSelect?.(validFiles);
      } else {
        onFileSelect?.(validFiles[0]);
      }
      resetInput();
    },
    [getValidFiles, multiple, onFileSelect, onFilesSelect],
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
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
      />
      {children}
    </div>
  );
};
