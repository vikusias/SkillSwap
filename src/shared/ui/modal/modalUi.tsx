import clsx from "clsx";
import { FC, memo } from "react";

import { ModalOverlay } from "./modal-overlay/modalOverlay";
import styles from "./modalUi.module.css";
import { TModalUiProps } from "./type";

export const ModalUi: FC<TModalUiProps> = memo(
  ({ image, imageAlt, title, description, onClose, children, noPadding }) => (
    <>
      <div
        className={clsx(styles.modal, {
          [styles.noPadding]: noPadding,
        })}
      >
        {image && <img className={styles.image} src={image} alt={imageAlt} />}
        {title && <div className={styles.title}>{title}</div>}
        {description && <div className={styles.description}>{description}</div>}

        {children && <div className={styles.content}>{children}</div>}
      </div>
      <ModalOverlay onClick={onClose} />
    </>
  ),
);
