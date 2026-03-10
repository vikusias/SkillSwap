import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactElement,
  ReactNode,
} from "react";

import styles from "./Typography.module.css";

type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "subtitle1"
  | "subtitle2"
  | "body1"
  | "body2"
  | "caption"
  | "overline";

type TypographyColor =
  | "primary"
  | "secondary"
  | "tertiary"
  | "error"
  | "success"
  | "warning"
  | "inherit";

type TypographyAs =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "label";

type TypographyBaseProps = {
  variant?: TypographyVariant;
  color?: TypographyColor;
  bold?: boolean;
  italic?: boolean;
  className?: string;
  children: ReactNode;
};

export type TypographyProps<As extends TypographyAs = "p"> =
  TypographyBaseProps & {
    as?: As;
  } & Omit<ComponentPropsWithoutRef<As>, keyof TypographyBaseProps | "as">;

const DEFAULT_TAG_BY_VARIANT = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle1: "p",
  subtitle2: "p",
  body1: "p",
  body2: "p",
  caption: "span",
  overline: "span",
} as const satisfies Record<TypographyVariant, TypographyAs>;

type VariantToTag<V extends TypographyVariant> =
  (typeof DEFAULT_TAG_BY_VARIANT)[V];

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
  const classes = [
    styles.root,
    styles[variant],
    styles[`color-${color}`],
    bold ? styles.bold : "",
    italic ? styles.italic : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component
      className={classes}
      {...(rest as ComponentPropsWithoutRef<ElementType>)}
    >
      {children}
    </Component>
  );
}
