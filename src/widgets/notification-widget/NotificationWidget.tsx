import { demoNotifications } from "@shared/mocks";
import { Button, Icon } from "@shared/ui";
import clsx from "clsx";

import styles from "./NotificationWidget.module.css";

export type NotificationType = "OFFER_TO_ME" | "ACCEPT_MY_OFFER";

export interface NotificationItem {
  id: string;
  type: NotificationType;
  senderName: string;
  createdAt: Date | string | number;
  isRead: boolean;
  href?: string;
  offerText?: string;
}

export interface NotificationWidgetProps {
  notifications?: NotificationItem[];
  className?: string;
  onReadAll?: () => void;
  onClearViewed?: () => void;
  onMarkAsRead?: (id: string) => void;
  onNavigate?: (item: NotificationItem) => void;
}

const getActionText = (type: NotificationType): string => {
  if (type === "OFFER_TO_ME") {
    return "предлагает вам обмен";
  }

  return "принял ваш обмен";
};

const getDetailsText = (item: NotificationItem): string => {
  if (item.type === "OFFER_TO_ME") {
    return item.offerText?.trim() || "Примите обмен, чтобы обсудить детали";
  }

  return "Перейдите в профиль, чтобы обсудить детали";
};

const formatDate = (rawDate: NotificationItem["createdAt"]): string => {
  const date = new Date(rawDate);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const today = new Date();
  const startOfToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const startOfGivenDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  const dayDiff =
    (startOfToday.getTime() - startOfGivenDate.getTime()) /
    (1000 * 60 * 60 * 24);

  if (dayDiff === 0) {
    return "сегодня";
  }

  if (dayDiff === 1) {
    return "вчера";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
  }).format(date);
};

export const NotificationWidget = ({
  notifications = demoNotifications,
  className,
  onReadAll,
  onClearViewed,
  onMarkAsRead,
  onNavigate,
}: NotificationWidgetProps) => {
  const unreadNotifications = notifications.filter((item) => !item.isRead);
  const viewedNotifications = notifications.filter((item) => item.isRead);

  const handleNavigate = (item: NotificationItem): void => {
    onMarkAsRead?.(item.id);

    if (onNavigate) {
      onNavigate(item);
      return;
    }

    if (item.href && typeof window !== "undefined") {
      window.open(item.href, "_self");
    }
  };

  const renderItem = (item: NotificationItem) => (
    <li
      key={item.id}
      className={clsx(styles.card, item.isRead && styles.card_viewed)}
    >
      <div className={styles.cardMain}>
        <Icon
          name="Idea"
          size="m"
          className={styles.icon}
          color="var(--color-neutral-text-primary)"
          ariaLabel="Уведомление"
        />
        <div className={styles.cardContent}>
          <p className={styles.action}>
            <span className={styles.sender}>{item.senderName}</span>{" "}
            {getActionText(item.type)}
          </p>
          <p className={styles.details}>{getDetailsText(item)}</p>

          {!item.isRead && (
            <Button
              type="button"
              variant="tertiary"
              className={styles.goToButton}
              onClick={() => handleNavigate(item)}
            >
              Перейти
            </Button>
          )}
        </div>
      </div>
      <time className={styles.date}>{formatDate(item.createdAt)}</time>
    </li>
  );

  return (
    <section className={clsx(styles.widget, className)}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.heading}>Новые уведомления</h2>
        <Button
          type="button"
          variant="tertiary"
          size="small"
          className={styles.headerActionButton}
          onClick={onReadAll}
        >
          Прочитать все
        </Button>
      </div>

      <ul className={styles.list}>
        {unreadNotifications.map((item) => renderItem(item))}
      </ul>

      <div className={styles.sectionHeader}>
        <h2 className={styles.heading}>Просмотренные</h2>
        <Button
          type="button"
          variant="tertiary"
          size="small"
          className={styles.headerActionButton}
          onClick={onClearViewed}
        >
          Очистить
        </Button>
      </div>

      <ul className={styles.list}>
        {viewedNotifications.map((item) => renderItem(item))}
      </ul>
    </section>
  );
};
