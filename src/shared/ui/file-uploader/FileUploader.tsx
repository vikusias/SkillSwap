import { FC, useCallback, useRef, useState, KeyboardEvent } from "react";
import type { DragEvent } from "react";

import styles from "./FileUploader.module.css";
import { FileUploaderProps } from "./type";

const fileMatchesAccept = (file: File, accept?: string): boolean => {
  if (!accept) {
    return true;
  }

  const normalizedAccept = accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);

  if (normalizedAccept.length === 0) {
    return true;
  }

  const fileName = file.name.toLowerCase();
  const mimeType = file.type.toLowerCase();

  return normalizedAccept.some((rule) => {
    if (rule.startsWith(".")) {
      return fileName.endsWith(rule);
    }

    if (rule.endsWith("/*")) {
      return mimeType.startsWith(rule.slice(0, -1));
    }

    return mimeType === rule;
  });
};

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
  const dragDepthRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  // Сброс input
  const resetInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const getValidFiles = useCallback(
    (fileList: FileList | File[] | null): File[] => {
      const files = Array.from(fileList ?? []).filter((file) =>
        fileMatchesAccept(file, accept),
      );

      if (!maxSizeMb) {
        return files;
      }

      return files.filter((file) => file.size / (1024 * 1024) <= maxSizeMb);
    },
    [accept, maxSizeMb],
  );

  const emitFiles = useCallback(
    (files: File[]) => {
      if (files.length === 0) {
        resetInput();
        return;
      }

      if (multiple) {
        onFilesSelect?.(files);
      } else {
        onFileSelect?.(files[0]);
      }

      resetInput();
    },
    [multiple, onFileSelect, onFilesSelect],
  );

  // Выбор файла
  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      emitFiles(getValidFiles(event.target.files));
    },
    [emitFiles, getValidFiles],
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

  const resetDragState = () => {
    dragDepthRef.current = 0;
    setIsDragging(false);
  };

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    if (disabled) return;

    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current += 1;

    if (event.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    if (disabled) return;

    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = "copy";
    setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (disabled) return;

    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);

    if (dragDepthRef.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    if (disabled) return;

    event.preventDefault();
    event.stopPropagation();
    resetDragState();
    emitFiles(getValidFiles(event.dataTransfer.files));
  };

  return (
    <div
      className={`${styles.wrapper} ${className}`}
      style={style}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      aria-disabled={disabled}
      data-dragging={isDragging}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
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
