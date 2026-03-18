import { ReactNode } from "react";

export type TCollapseProps = {
  // надпись у списка или надпись для раскрытия списка
  title: string;

  // содержимое списка
  children: ReactNode;

  // подсписок / продолжающийся список
  variant?: "basic" | "disappearing";

  // нужна ли стрелка
  arrow?: boolean;

  // открыт ли список по умолчанию
  isOpen?: boolean;
};
