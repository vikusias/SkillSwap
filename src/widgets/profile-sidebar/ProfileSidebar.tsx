import { Request, MessageText, Like, Idea, User } from "@shared/assets/icons";
import { Button } from "@shared/ui";
import stylesButton from "@shared/ui/Button/Button.module.css";
import clsx from "clsx";
import React, { KeyboardEvent } from "react";
import { NavLink } from "react-router-dom";

import styles from "./ProfileSidebar.module.css";

// Типы для идентификаторов
export type ProfileSidebarItemId =
  | "requests"
  | "exchanges"
  | "favorites"
  | "skills"
  | "personal-data";
// Тип иконки
type IconComponent = React.FC<React.SVGProps<SVGSVGElement>>;
// API
export interface ProfileSidebarItem {
  id: ProfileSidebarItemId;
  label: string;
  icon: IconComponent;
  to?: string;
  disabled?: boolean;
}
// Пропсы
interface ProfileSidebarProps {
  items?: ProfileSidebarItem[]; // теперь опционально, есть дефолт
  activeItemId: ProfileSidebarItemId;
  onItemClick?: (id: ProfileSidebarItemId) => void;
  className?: string;
}
// Список пунктов меню
const defaultItems: ProfileSidebarItem[] = [
  {
    id: "requests",
    label: "Заявки",
    icon: Request,
    to: "/profile/requests",
    disabled: false,
  },
  {
    id: "exchanges",
    label: "Мои обмены",
    icon: MessageText,
    to: "/profile/exchanges",
    disabled: false,
  },
  {
    id: "favorites",
    label: "Избранное",
    icon: Like,
    to: "/profile/favorites",
    disabled: false,
  },
  {
    id: "skills",
    label: "Мои навыки",
    icon: Idea,
    to: "/profile/skills",
    disabled: false,
  },
  {
    id: "personal-data",
    label: "Личные данные",
    icon: User,
    to: "/profile",
    disabled: false,
  },
];
// Основной компонент
export const ProfileSidebar: React.FC<ProfileSidebarProps> = ({
  className,
  onItemClick,
  items = defaultItems,
  activeItemId,
}) => {
  // Клик
  const handleClick = (id: ProfileSidebarItemId, disabled?: boolean) => {
    if (disabled) return;
    onItemClick?.(id);
  };
  // Использование с клавиатуры
  const handleKeyDown = (
    e: KeyboardEvent<HTMLElement>,
    index: number,
    disabled?: boolean,
  ) => {
    if (disabled) return;

    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      let prevIndex = index - 1;
      if (prevIndex < 0) prevIndex = items.length - 1;
      while (items[prevIndex].disabled) {
        prevIndex = prevIndex - 1;
        if (prevIndex < 0) prevIndex = items.length - 1;
      }
      onItemClick?.(items[prevIndex].id);
    } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      let nextIndex = index + 1;
      if (nextIndex >= items.length) nextIndex = 0;
      while (items[nextIndex].disabled) {
        nextIndex = nextIndex + 1;
        if (nextIndex >= items.length) nextIndex = 0;
      }
      onItemClick?.(items[nextIndex].id);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick(items[index].id, items[index].disabled);
    }
  };

  return (
    // Обработка меню
    <nav
      className={clsx(styles.sidebar, className)}
      aria-label="Профиль — меню"
      role="navigation"
    >
      <ul className={styles.menuList} role="list">
        {items.map(({ id, label, icon: Icon, to, disabled }, index) => {
          const isActive = activeItemId === id;
          const buttonClassName = clsx(
            styles.menuButton,
            stylesButton.button,
            stylesButton.ghost,
            isActive && styles.active,
            disabled && styles.disabled,
          );
          // Использование ссылки с подсветкой выбранного маршрута
          if (to) {
            return (
              <li key={id} className={styles.menuItem} role="none">
                <NavLink
                  to={to}
                  className={({ isActive: navIsActive }) =>
                    clsx(
                      buttonClassName,
                      navIsActive && styles.active,
                      disabled && styles.disabled,
                    )
                  }
                  tabIndex={disabled ? -1 : 0}
                  aria-disabled={disabled ? "true" : undefined}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleClick(id, disabled)}
                  onKeyDown={(e) => handleKeyDown(e, index, disabled)}
                >
                  <Icon
                    aria-hidden="true"
                    focusable="false"
                    className={styles.icon}
                  />
                  <span>{label}</span>
                </NavLink>
              </li>
            );
          }
          // Случай без указанного пути
          return (
            <li key={id} className={styles.menuItem} role="none">
              <Button
                variant="tertiary"
                className={buttonClassName}
                disabled={disabled}
                type="button"
                onClick={() => handleClick(id, disabled)}
                onKeyDown={(e) => handleKeyDown(e, index, disabled)}
              >
                <Icon
                  aria-hidden="true"
                  focusable="false"
                  className={styles.icon}
                />
                <span>{label}</span>
              </Button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default ProfileSidebar;
