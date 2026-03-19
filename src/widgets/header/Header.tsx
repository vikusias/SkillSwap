import { Button, IconButton, Icon, Typography, Logo } from "@shared/ui";
import { Avatar } from "@shared/ui/Avatar";
import { Input } from "@shared/ui/Input/Input";
import {
  NotificationWidget,
  NotificationItem,
} from "@widgets/notification-widget/NotificationWidget";
import React, { useState, useRef, useEffect } from "react";

import styles from "./Header.module.css";
// Моковые данные пользователя
const user = {
  name: "Alex Green",
  avatar: "/mock/avatar.png",
};
// Моковые уведомления
const initialNotifications: NotificationItem[] = [
  {
    id: "1",
    type: "OFFER_TO_ME",
    senderName: "Иван",
    createdAt: new Date(),
    isRead: false,
    offerText: "Специальное предложение",
    href: "/offer/1",
  },
  {
    id: "2",
    type: "ACCEPT_MY_OFFER",
    senderName: "Елена",
    createdAt: new Date(),
    isRead: true,
  },
];
// Вынесенный компонент для поля поиска с иконкой
interface SearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange }) => (
  <Input
    placeholder="Искать навык"
    value={value}
    onChange={onChange}
    leftIcon={<Icon name="Search" size={16} />}
    variant="search"
    className={styles.search}
  />
);
// Компонент Header
const Header: React.FC = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(initialNotifications); // состояние уведомлений

  const notificationRef = useRef<HTMLDivElement | null>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const toggleNotifications = () => {
    setNotificationsOpen((prev) => !prev);
  };

  // Очистка уведомлений и закрытие меню уведомлений
  const handleClearNotifications = () => {
    setNotifications([]);
    setNotificationsOpen(false);
  };

  // Закрываем dropdown при клике вне области уведомлений
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationsOpen &&
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notificationsOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.leftGroup}>
        <Logo withText className={styles.logo} />
      </div>

      <nav className={styles.navGroup}>
        <a href="#" className={styles.link} onClick={(e) => e.preventDefault()}>
          О проекте
        </a>

        <a href="#" className={styles.link} onClick={(e) => e.preventDefault()}>
          Все навыки
          <Icon
            name="ChevronDown"
            size={16}
            style={{ marginLeft: 4, color: "#000", verticalAlign: "middle" }}
          />
        </a>
      </nav>

      <SearchInput value={searchValue} onChange={handleSearchChange} />

      <div className={styles.actionsGroup}>
        <IconButton
          aria-label="смена темы"
          icon="Moon"
          withBg={true}
          size="m"
          className={styles.headerIconButton}
        />

        {isAuth ? (
          <>
            <div className={styles.notificationWrapper} ref={notificationRef}>
              <IconButton
                aria-label="уведомления"
                onClick={toggleNotifications}
                icon="Notification"
                className={styles.headerIconButton}
              />

              {notificationsOpen && (
                <div className={styles.notificationDropdown}>
                  <NotificationWidget
                    notifications={notifications}
                    onClearViewed={handleClearNotifications}
                  />
                </div>
              )}
            </div>

            <IconButton
              aria-label="лайки"
              icon="Like"
              className={styles.headerIconButton}
            />
            <Typography className={styles.userName}>{user.name}</Typography>
            <Avatar
              src={user.avatar}
              alt={user.name}
              className={styles.avatar}
            />
          </>
        ) : (
          <>
            <Button
              variant="primary"
              onClick={() => setIsAuth(true)}
              className={styles.headerButton}
            >
              Войти
            </Button>
            <Button
              variant="primary"
              color="primary"
              className={styles.headerButton}
            >
              Зарегистрироваться
            </Button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
