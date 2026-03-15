export type TModalProps = {
  image?: string;
  imageAlt?: string;
  title?: string;
  description?: string;
  onClose: () => void;
  children?: React.ReactNode;
  noPadding?: boolean;

  // Для того, чтобы работал компонент Modal, нужно передавать только его состояние,
  // не применяя условного рендеринга.
  // За рендеринг отвечает CSSTransition

  isModalOpened: boolean;
};

export type TModalUiProps = {
  image?: string;
  imageAlt?: string;
  title?: string;
  description?: string;
  onClose: () => void;
  children?: React.ReactNode;
  noPadding?: boolean;
  isModalOpened: boolean;
};
