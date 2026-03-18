import styles from './ErrorPage.module.css';

type ErrorPageProps = {
  title: string;
  description: string;
  image: string | React.ReactNode;
  alt?: string;
  onHomeClick?: () => void;
  onReportClick?: () => void;
};

export const ErrorPage = ({
  title,
  description,
  image,
  onHomeClick,
  onReportClick
}: ErrorPageProps) => {
  return (
    <div className={styles.container}>
      {image && <div className={styles.image}>{image}</div>}

      <h1 className={styles.title}>{title}</h1>

      <p className={styles.description}>{description}</p>

      {(onHomeClick || onReportClick) && (
        <div className={styles.actions}>
          {onReportClick && (
            <button
              className={styles.outlineButton}
              onClick={onHomeClick}
            >
              Сообщить об ошибке
            </button>
          )}

          {onHomeClick && (
            <button
              className={styles.primaryButton}
              onClick={onHomeClick}
            >
              На главную
            </button>
          )}
        </div>
      )}
    </div>
  );
};