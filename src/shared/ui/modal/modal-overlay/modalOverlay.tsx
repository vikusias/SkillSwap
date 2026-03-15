import styles from "./modalOverlay.module.css";

export const ModalOverlay = ({ onClick }: { onClick: () => void }) => (
  <div className={styles.overlay} onClick={onClick} />
);
