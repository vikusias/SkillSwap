import { FC, memo, useEffect } from "react";
import { createPortal } from "react-dom";

import { ModalUi } from "./modalUi";
import { TModalProps } from "./type";

export const Modal: FC<TModalProps> = memo(
  ({
    image,
    imageAlt,
    title,
    description,
    onClose,
    children,
    noPadding,
    isModalOpened,
  }) => {
    useEffect(() => {
      const handleEsc = (e: globalThis.KeyboardEvent): void => {
        if (e.key === "Escape") onClose();
      };

      document.addEventListener("keydown", handleEsc);

      return () => {
        document.removeEventListener("keydown", handleEsc);
      };
    }, [onClose]);

    let modalRoot = document.getElementById("modals");

    if (!modalRoot) {
      modalRoot = document.createElement("div");
      modalRoot.id = "modals";
      document.body.appendChild(modalRoot);
    }

    return createPortal(
      <ModalUi
        image={image}
        imageAlt={imageAlt}
        title={title}
        description={description}
        noPadding={noPadding}
        onClose={onClose}
        isModalOpened={isModalOpened}
      >
        {children}
      </ModalUi>,
      modalRoot as HTMLDivElement,
    );
  },
);
