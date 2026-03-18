import { CSSProperties, ReactNode } from "react";

export interface FileUploaderProps {
  /** Элемент, который станет кликабельным (Button, Avatar, Icon и т.д.) */
  children: ReactNode;

  /** Коллбэк, возвращающий выбранный файл */
  onFileSelect: (file: File) => void;

  /** Допустимые форматы файлов */
  accept?: string;

  /** Максимальный вес файла в Мб */
  maxSizeMb?: number;

  disabled?: boolean;

  /** Передача внешних стилей */
  className?: string;

  /** Инлайновые стили */
  style?: CSSProperties;

  /** Описание для скринридеров */
  ariaLabel?: string;
}
