import clsx from "clsx";
import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactElement,
} from "react";

import {
  DEFAULT_TAG_BY_VARIANT,
  TypographyAs,
  TypographyBaseProps,
  TypographyProps,
  TypographyVariant,
  VariantToTag,
} from "./types";
import styles from "./Typography.module.css";

export function Typography<As extends TypographyAs>(
  props: TypographyProps<As> & { as: As },
): ReactElement;
export function Typography<V extends TypographyVariant>(
  props: TypographyBaseProps & {
    variant?: V;
    as?: undefined;
  } & Omit<
      ComponentPropsWithoutRef<VariantToTag<V>>,
      keyof TypographyBaseProps | "as"
    >,
): ReactElement;

export function Typography({
  variant = "body1",
  as,
  color = "primary",
  bold = false,
  italic = false,
  className,
  children,
  ...rest
}: TypographyBaseProps & {
  variant?: TypographyVariant;
  as?: TypographyAs;
} & Omit<
    ComponentPropsWithoutRef<TypographyAs>,
    keyof TypographyBaseProps | "as"
  >) {
  const Component = (as ?? DEFAULT_TAG_BY_VARIANT[variant]) as ElementType;
  const classes = clsx(
    styles.root,
    styles[variant],
    styles[`color-${color}`],
    { [styles.bold]: bold, [styles.italic]: italic },
    className,
  );

  return (
    <Component
      className={classes}
      {...(rest as ComponentPropsWithoutRef<ElementType>)}
    >
      {children}
    </Component>
  );
}
