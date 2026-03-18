import { CSSProperties, ReactNode } from "react";

interface BaseFileUploaderProps {
  /** Элемент, который станет кликабельным (Button, Avatar, Icon и т.д.) */
  children: ReactNode;

  /** Допустимые форматы файлов */
  accept?: string;

  /** Разрешить выбор нескольких файлов */
  multiple?: boolean;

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

interface SingleFileUploaderProps extends BaseFileUploaderProps {
  /** Коллбэк, возвращающий выбранный файл */
  onFileSelect: (file: File) => void;
  onFilesSelect?: never;
  multiple?: false;
}

interface MultiFileUploaderProps extends BaseFileUploaderProps {
  /** Коллбэк, возвращающий выбранные файлы */
  onFilesSelect: (files: File[]) => void;
  onFileSelect?: never;
  multiple: true;
}

export type FileUploaderProps =
  | SingleFileUploaderProps
  | MultiFileUploaderProps;
