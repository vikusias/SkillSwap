import type { ComponentPropsWithoutRef } from "react";

type CounterBaseProps = {
  value: number;
  max?: number;
  showZero?: boolean;
};

export type CounterProps = CounterBaseProps &
  Omit<ComponentPropsWithoutRef<"span">, "children">;
