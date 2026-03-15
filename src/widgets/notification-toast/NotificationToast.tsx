import { Button } from "@shared/ui";
import { Icon } from "@shared/ui/icon/Icon";
import clsx from "clsx";

import type { NotificationItem } from "../notification-widget/NotificationWidget";

import styles from "./NotificationToast.module.css";

export interface NotificationToastProps {
  notification: Pick<NotificationItem, "type" | "senderName" | "offerText">;
  className?: string;
  onClose?: () => void;
}

const getNotificationMessage = (
  notification: NotificationToastProps["notification"],
): string => {
  if (notification.type === "OFFER_TO_ME") {
    return `${notification.senderName} предлагает вам обмен`;
  }

  return `${notification.senderName} принял ваш обмен`;
};

export const NotificationToast = ({
  notification,
  className,
  onClose,
}: NotificationToastProps) => (
  <section
    className={clsx(styles.toast, className)}
    role="status"
    aria-live="polite"
  >
    <div className={styles.content}>
      <Icon
        name="Idea"
        size={24}
        className={styles.icon}
        color="var(--color-neutral-text-primary)"
        ariaLabel="Новое уведомление"
      />
      <p className={styles.message}>{getNotificationMessage(notification)}</p>
    </div>

    {onClose && (
      <Button
        type="button"
        variant="tertiary"
        size="small"
        className={styles.closeButton}
        onClick={onClose}
      >
        <Icon name="Cross" size={20} className={styles.closeIcon} />
        <span className={styles.visuallyHidden}>Закрыть уведомление</span>
      </Button>
    )}
  </section>
);
