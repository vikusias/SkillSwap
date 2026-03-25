import { demoNotifications } from "@shared/mocks";
import {
  Button,
  Icon,
  IconButton,
  Logo,
  Typography,
  type IconName,
} from "@shared/ui";
import { Avatar } from "@shared/ui/Avatar";
import { Input } from "@shared/ui/Input/Input";
import {
  NotificationItem,
  NotificationWidget,
} from "@widgets/notification-widget/NotificationWidget";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import styles from "./Header.module.css";
import { SkillsMegaMenu } from "./ui/skills-mega-menu";

export interface HeaderUser {
  name?: string;
  avatar?: string;
}

export interface HeaderNavItem {
  label: string;
  href?: string;
  iconName?: IconName;
}

export interface HeaderProps {
  isAuth?: boolean;
  user?: HeaderUser;
  navigationItems?: HeaderNavItem[];
  notifications?: NotificationItem[];
  searchValue?: string;
  className?: string;
  onSearchChange?: (value: string) => void;
  onLoginClick?: () => void;
  onRegisterClick?: () => void;
  onThemeToggle?: () => void;
  onFavoritesClick?: () => void;
  onReadAllNotifications?: () => void;
  onClearViewedNotifications?: () => void;
  onNotificationRead?: (id: string) => void;
  onNotificationNavigate?: (item: NotificationItem) => void;
}

interface SearchInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchInput = ({ value, onChange }: SearchInputProps) => (
  <Input
    aria-label="Поиск навыка"
    className={styles.search}
    placeholder="Искать навык"
    value={value}
    onChange={onChange}
    leftIcon={<Icon name="Search" size={16} />}
    variant="search"
  />
);

const cloneNotifications = (
  notifications: NotificationItem[],
): NotificationItem[] =>
  notifications.map((notification) => ({
    ...notification,
  }));

export const Header: React.FC<HeaderProps> = ({
  isAuth = false,
  user,
  navigationItems = [],
  notifications = demoNotifications,
  searchValue,
  className,
  onSearchChange,
  onLoginClick,
  onRegisterClick,
  onThemeToggle,
  onFavoritesClick,
  onReadAllNotifications,
  onClearViewedNotifications,
  onNotificationRead,
  onNotificationNavigate,
}) => {
  const [isSkillsMenuOpen, setIsSkillsMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [internalNotifications, setInternalNotifications] = useState<
    NotificationItem[]
  >(() => cloneNotifications(notifications));
  const [internalSearchValue, setInternalSearchValue] = useState(
    searchValue ?? "",
  );
  const skillsMenuRef = useRef<HTMLDivElement | null>(null);
  const notificationRef = useRef<HTMLDivElement | null>(null);
  const resolvedSearchValue = searchValue ?? internalSearchValue;
  const hasUnreadNotifications = internalNotifications.some(
    (item) => !item.isRead,
  );
  const hasProfile = Boolean(user?.name || user?.avatar);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isSkillsMenuOpen &&
        skillsMenuRef.current &&
        !skillsMenuRef.current.contains(event.target as Node)
      ) {
        setIsSkillsMenuOpen(false);
      }

      if (
        notificationsOpen &&
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSkillsMenuOpen(false);
        setNotificationsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSkillsMenuOpen, notificationsOpen]);

  useEffect(() => {
    setInternalNotifications(cloneNotifications(notifications));
  }, [notifications]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;

    if (searchValue === undefined) {
      setInternalSearchValue(nextValue);
    }

    onSearchChange?.(nextValue);
  };

  const handleNotificationNavigate = (item: NotificationItem) => {
    if (onNotificationNavigate) {
      onNotificationNavigate(item);
    }

    setNotificationsOpen(false);
  };

  const handleReadAllNotifications = () => {
    setInternalNotifications((previousNotifications) =>
      previousNotifications.map((notification) => ({
        ...notification,
        isRead: true,
      })),
    );

    onReadAllNotifications?.();
  };

  const handleClearViewedNotifications = () => {
    setInternalNotifications((previousNotifications) =>
      previousNotifications.filter((notification) => !notification.isRead),
    );

    onClearViewedNotifications?.();
  };

  const handleNotificationRead = (id: string) => {
    setInternalNotifications((previousNotifications) =>
      previousNotifications.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              isRead: true,
            }
          : notification,
      ),
    );

    onNotificationRead?.(id);
  };

  return (
    <header className={clsx(styles.header, className)}>
      <div className={styles.logo}>
        <Logo withText />
      </div>

      <nav className={styles.navGroup} aria-label="Основная навигация">
        {navigationItems.map((item) => (
          item.href ? (
            <Link
              key={`${item.label}-${item.href ?? "link"}`}
              to={item.href}
              className={styles.link}
            >
              <span>{item.label}</span>
              {item.iconName && <Icon name={item.iconName} size={16} />}
            </Link>
          ) : (
            <button
              key={`${item.label}-noop`}
              type="button"
              className={styles.link}
              aria-label={`${item.label} временно недоступно`}
            >
              <span>{item.label}</span>
              {item.iconName && <Icon name={item.iconName} size={16} />}
            </button>
          )
        ))}

        <div ref={skillsMenuRef}>
          <button
            type="button"
            className={clsx(
              styles.link,
              isSkillsMenuOpen && styles.skillsMenuTriggerOpen,
            )}
            aria-expanded={isSkillsMenuOpen}
            aria-controls="skills-mega-menu"
            onClick={() => setIsSkillsMenuOpen((prevState) => !prevState)}
          >
            <span>Все навыки</span>
            <Icon
              name={isSkillsMenuOpen ? "ChevronUp" : "ChevronDown"}
              size={16}
            />
          </button>

          {isSkillsMenuOpen && (
            <div className={styles.skillsMenuPopover} id="skills-mega-menu">
              <SkillsMegaMenu />
            </div>
          )}
        </div>
      </nav>

      <SearchInput value={resolvedSearchValue} onChange={handleSearchChange} />

      <div className={styles.actionsGroup}>
        {isAuth ? (
          <div className={styles.authActionsGroup}>
            <div className={styles.iconActions}>
              <IconButton
                aria-label="смена темы"
                icon="Moon"
                size="m"
                onClick={onThemeToggle}
              />

              <div className={styles.notificationWrapper} ref={notificationRef}>
                <IconButton
                  aria-label="уведомления"
                  onClick={() => setNotificationsOpen((prev) => !prev)}
                  icon="Notification"
                  withDot={hasUnreadNotifications}
                />

                {notificationsOpen && (
                  <div className={styles.notificationDropdown}>
                    <NotificationWidget
                      notifications={internalNotifications}
                      onReadAll={handleReadAllNotifications}
                      onClearViewed={handleClearViewedNotifications}
                      onMarkAsRead={handleNotificationRead}
                      onNavigate={handleNotificationNavigate}
                    />
                  </div>
                )}
              </div>

              <IconButton
                aria-label="лайки"
                icon="Like"
                onClick={onFavoritesClick}
              />
            </div>

            {hasProfile && (
              <div className={styles.profileGroup}>
                {user?.name && (
                  <Typography
                    as="span"
                    variant="body1"
                    className={styles.profileName}
                  >
                    {user.name}
                  </Typography>
                )}
                <Link
                  to="/profile"
                  className={styles.avatarLink}
                  aria-label="Перейти в профиль"
                >
                  <Avatar
                    src={user?.avatar}
                    alt={user?.name ?? "Профиль пользователя"}
                  />
                </Link>
              </div>
            )}
          </div>
        ) : (
          <>
            <IconButton
              aria-label="смена темы"
              icon="Moon"
              size="m"
              onClick={onThemeToggle}
            />

            <div className={styles.guestButtons}>
              <Button variant="secondary" onClick={onLoginClick}>
                Войти
              </Button>
              <Button variant="primary" onClick={onRegisterClick}>
                Зарегистрироваться
              </Button>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
