import React, { useState } from "react";

import iconImage from "../../assets/icons/user-circle.svg";

import styles from "./Avatar.module.css";
import { AvatarProps } from "./Type";

// Объявление класса
export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = "Аватар",
  size,
  className,
}) => {
  // Обработка размера
  const avatarSize = typeof size === "number" ? `${size}px` : size || "40px";

  // В CSS используем переменную для размеров
  const styleAvatar = {
    "--avatar-size": avatarSize,
  } as React.CSSProperties;

  // Отслеживание ошибок при загрузке изображения
  const [iconError, setIconError] = useState(false);

  return (
    <div
      // Контейнер для аватара
      className={`${styles.avatar} ${className || ""}`}
      style={styleAvatar}
      aria-label={alt}
    >
      {src && !iconError ? (
        <img
          src={src}
          alt={alt}
          className={styles.avatarImage}
          // Обработка ошибки
          onError={() => setIconError(true)}
        />
      ) : (
        // Ситуация, если произошла ошибка
        <img src={iconImage} alt={alt} className={styles.avatarImage} />
      )}
    </div>
  );
};
