// Один элемент галереи: либо просто url-строка, либо объект с метаданными
export type ImageGalleryImage =
  | string
  | {
      // Текст для атрибута alt у изображения
      alt?: string;
      // Стабильный ключ для рендера списка (если не передан, берется индекс)
      id?: number | string;
      // Ссылка на изображение
      src: string;
    };

export interface ImageGalleryProps {
  // Дополнительный css-класс внешнего контейнера
  className?: string;
  // Массив изображений для галереи
  images: ImageGalleryImage[];
  // Индекс стартового слайда.
  initialSlide?: number;
  // Колбэк при смене активного слайда
  onSlideChange?: (index: number) => void;
  // Показывать ли кнопки навигации (prev/next)
  showNavigation?: boolean;
  // Сколько миниатюр показывать в правой колонке
  thumbsPerView?: number;
}
