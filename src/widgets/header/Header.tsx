import userCircleIcon from "@shared/assets/icons/user-circle.svg";
import { Button, Icon, IconButton, Logo, Typography } from "@shared/ui";
import { Avatar } from "@shared/ui/Avatar";
import { Input } from "@shared/ui/Input/Input";
import {
  NotificationItem,
  NotificationWidget,
} from "@widgets/notification-widget/NotificationWidget";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";

import styles from "./Header.module.css";
import { SkillsMegaMenu } from "./ui/skills-mega-menu";

type HeaderUser = {
  name: string;
  avatar: string;
};

export interface HeaderProps {
  isAuth?: boolean;
  user?: HeaderUser;
  notifications?: NotificationItem[];
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onLoginClick?: () => void;
  onRegisterClick?: () => void;
}

const defaultUser: HeaderUser = {
  name: "Alex Green",
  avatar: userCircleIcon,
};

const defaultNotifications: NotificationItem[] = [
  {
    id: "1",
    type: "OFFER_TO_ME",
    senderName: "Иван",
    createdAt: new Date(),
    isRead: false,
    offerText: "Специальное предложение",
  },
  {
    id: "2",
    type: "ACCEPT_MY_OFFER",
    senderName: "Елена",
    createdAt: new Date(),
    isRead: true,
  },
  {
    id: "3",
    type: "OFFER_TO_ME",
    senderName: "Иван",
    createdAt: new Date(),
    isRead: false,
    offerText: "Специальное предложение",
  },
];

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
// Основной компонент 
const Header: React.FC<HeaderProps> = ({
  isAuth,
  user = defaultUser,
  notifications = defaultNotifications,
  searchValue,
  onSearchChange,
  onLoginClick,
  onRegisterClick,
}) => {
  const [isSkillsMenuOpen, setIsSkillsMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [internalSearchValue, setInternalSearchValue] = useState(
    searchValue ?? "",
  );
  const [notificationItems, setNotificationItems] =
    useState<NotificationItem[]>(notifications);
  const skillsMenuRef = useRef<HTMLDivElement | null>(null);
  const notificationRef = useRef<HTMLDivElement | null>(null);

  const resolvedIsAuth = isAuth ?? false;
  const resolvedSearchValue = searchValue ?? internalSearchValue;
  const hasUnreadNotifications = notificationItems.some((item) => !item.isRead);

  useEffect(() => {
    setNotificationItems(notifications);
  }, [notifications]);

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

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;

    if (searchValue === undefined) {
      setInternalSearchValue(nextValue);
    }

    onSearchChange?.(nextValue);
  };

  const handleReadAll = () => {
    setNotificationItems((prevItems) =>
      prevItems.map((item) => ({ ...item, isRead: true })),
    );
  };

  const handleClearViewed = () => {
    setNotificationItems((prevItems) =>
      prevItems.filter((item) => !item.isRead),
    );
  };

  const handleMarkAsRead = (id: string) => {
    setNotificationItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, isRead: true } : item,
      ),
    );
  };

  const handleNotificationNavigate = () => {
    setNotificationsOpen(false);
  };

  return (
    <header className={styles.header}>
      <Logo withText />

      <nav className={styles.navGroup}>
        <a
          href="#"
          className={styles.link}
          onClick={(event) => event.preventDefault()}
        >
          О проекте
        </a>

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
        {resolvedIsAuth ? (
          <div className={styles.authActionsGroup}>
            <div className={styles.iconActions}>
              <IconButton aria-label="смена темы" icon="Moon" size="m" />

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
                      notifications={notificationItems}
                      onReadAll={handleReadAll}
                      onClearViewed={handleClearViewed}
                      onMarkAsRead={handleMarkAsRead}
                      onNavigate={handleNotificationNavigate}
                    />
                  </div>
                )}
              </div>

              <IconButton aria-label="лайки" icon="Like" />
            </div>

            <div className={styles.profileGroup}>
              <Typography as="span" variant="body1">
                {user.name}
              </Typography>
              <Avatar src={user.avatar} alt={user.name} />
            </div>
          </div>
        ) : (
          <>
            <IconButton aria-label="смена темы" icon="Moon" size="m" />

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
