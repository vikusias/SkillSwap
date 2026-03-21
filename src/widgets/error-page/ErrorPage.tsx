import { Button } from "@shared/ui";
import type { ReactNode } from "react";

import styles from "./ErrorPage.module.css";

type ErrorPageProps = {
  title: string;
  description: string;
  image: ReactNode;
  onHomeClick?: () => void;
  onReportClick?: () => void;
};

export const ErrorPage = ({
  title,
  description,
  image,
  onHomeClick,
  onReportClick,
}: ErrorPageProps) => (
  <div className={styles.container}>
    {image && <div className={styles.image}>{image}</div>}

    <h1 className={styles.title}>{title}</h1>

    <p className={styles.description}>{description}</p>

    {(onHomeClick || onReportClick) && (
      <div className={styles.actions}>
        {onReportClick && (
          <Button variant="secondary" size="large" onClick={onReportClick}>
            Сообщить об ошибке
          </Button>
        )}

        {onHomeClick && (
          <Button variant="primary" size="large" onClick={onHomeClick}>
            На главную
          </Button>
        )}
      </div>
    )}
  </div>
);
