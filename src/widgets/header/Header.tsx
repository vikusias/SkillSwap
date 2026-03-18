import { Button, IconButton, Icon, Typography, Logo } from "@shared/ui";
import { Avatar } from "@shared/ui/Avatar";
import { Input } from "@shared/ui/Input/Input";
import {
  NotificationWidget,
  NotificationItem,
} from "@widgets/notification-widget/NotificationWidget";
import React, { useState } from "react";

import styles from "./Header.module.css";

// Моковые данные пользователя
const user = {
  name: "Alex Green",
  avatar: "/mock/avatar.png",
};

// Моковые уведомления
const notifications: NotificationItem[] = [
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
    createdAt: Date.now(),
    isRead: true,
  },
];

// Вынесенный компонент для поля поиска с иконкой
interface SearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange }) => (
  <div style={{ position: "relative", display: "inline-block" }}>
    <Input
      placeholder="Искать навык"
      value={value}
      onChange={onChange}
      className={styles.search}
      style={{ paddingLeft: 30 }}
    />
    <Icon name="Search" size={16} className={styles.searchIcon} />
  </div>
);

// Компонент Header
const Header: React.FC = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const toggleNotifications = () => {
    setNotificationsOpen((prev) => !prev);
  };

  return (
    <header className={styles.header}>
      {isAuth ? (
        <>
          <Logo className={styles.logo} />

          <a
            href="#"
            className={styles.link}
            onClick={(e) => e.preventDefault()}
          >
            О проекте
          </a>

          <a href="#" className={styles.link}>
            Все навыки
            <Icon name="ChevronDown" size={16} />
          </a>

          {/* Используем SearchInput из вне */}
          <SearchInput value={searchValue} onChange={handleSearchChange} />

          <IconButton aria-label="смена темы" icon="Moon" />

          <IconButton
            aria-label="уведомления"
            onClick={toggleNotifications}
            icon="Notification"
          />

          <IconButton aria-label="лайки" icon="Like" />

          {notificationsOpen && (
            <NotificationWidget
              notifications={notifications}
              onClearViewed={toggleNotifications}
            />
          )}

          <Typography className={styles.userName}>{user.name}</Typography>
          <Avatar src={user.avatar} alt={user.name} />
        </>
      ) : (
        <>
          <Logo className={styles.logo} />

          <a
            href="#"
            className={styles.link}
            onClick={(e) => e.preventDefault()}
          >
            О проекте
          </a>

          <a href="#" className={styles.link}>
            Все навыки
          </a>

          <SearchInput value={searchValue} onChange={handleSearchChange} />

          <IconButton
            aria-label="смена темы"
            icon="Moon"
            withBg={true}
            size="m"
          />

          <Button variant="primary" onClick={() => setIsAuth(true)}>
            Войти
          </Button>

          <Button variant="primary" color="primary">
            Зарегистрироваться
          </Button>
        </>
      )}
    </header>
  );
};

export default Header;
