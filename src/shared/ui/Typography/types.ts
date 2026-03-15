import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type TypographyVariant = "h1" | "h2" | "h3" | "h4" | "body1" | "caption";

export type TypographyColor =
  | "primary"
  | "secondary"
  | "tertiary"
  | "error"
  | "success"
  | "warning"
  | "inherit";

export type TypographyAs =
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

export type TypographyBaseProps = {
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

export const DEFAULT_TAG_BY_VARIANT = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  body1: "p",
  caption: "span",
} as const satisfies Record<TypographyVariant, TypographyAs>;

export type VariantToTag<V extends TypographyVariant> =
  (typeof DEFAULT_TAG_BY_VARIANT)[V];
