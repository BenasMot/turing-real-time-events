import * as React from "react";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { css } from "../styled-system/css";
import type { SystemStyleObject } from "../styled-system/types/system-types";
import { cx } from "@/utils/cx";

type AsProp<T extends ElementType> = { as?: T };

type TextVariant = "body" | "muted" | "heading" | "label" | "mono";
type TextSize = "sm" | "md" | "lg";
type TextWeight = "regular" | "medium" | "semibold";

type TextOwnProps = {
  className?: string;
  style?: React.CSSProperties;

  variant?: TextVariant;
  size?: TextSize;
  weight?: TextWeight;

  align?: SystemStyleObject["textAlign"];
  transform?: SystemStyleObject["textTransform"];

  truncate?: boolean;
  lineClamp?: number;

  color?: SystemStyleObject["color"];
  css?: SystemStyleObject;
};

export type TextProps<T extends ElementType = "p"> = AsProp<T> &
  TextOwnProps &
  Omit<ComponentPropsWithoutRef<T>, keyof TextOwnProps | "as" | "style">;

const defaultTagByVariant: Record<TextVariant, ElementType> = {
  body: "p",
  muted: "p",
  heading: "h3",
  label: "span",
  mono: "span",
};

const fontWeightByWeight: Record<TextWeight, SystemStyleObject["fontWeight"]> =
  {
    regular: 400,
    medium: 500,
    semibold: 600,
  };

function getTextStyles(opts: {
  variant: TextVariant;
  size: TextSize;
  weight: TextWeight;
  align?: SystemStyleObject["textAlign"];
  transform?: SystemStyleObject["textTransform"];
  truncate?: boolean;
  lineClamp?: number;
  color?: SystemStyleObject["color"];
}): SystemStyleObject {
  const {
    variant,
    size,
    weight,
    align,
    transform,
    truncate,
    lineClamp,
    color,
  } = opts;

  const sizeStyles: SystemStyleObject =
    size === "sm"
      ? { fontSize: "sm", lineHeight: "sm" }
      : size === "lg"
        ? { fontSize: "lg", lineHeight: "lg" }
        : { fontSize: "md", lineHeight: "md" };

  const variantStyles: SystemStyleObject =
    variant === "heading"
      ? {
          fontFamily:
            "Roboto, var(--font-geist-sans, Arial, Helvetica, sans-serif)",
          fontStyle: "normal",
          fontWeight: 500,
          fontSize: "30px",
          lineHeight: "38px",
          color: "textPrimary",
        }
      : variant === "muted"
        ? {
            color: "textSecondary",
          }
        : variant === "label"
          ? {
              fontSize: "sm",
              lineHeight: "sm",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              color: "textSecondary",
            }
          : variant === "mono"
            ? {
                fontFamily:
                  "var(--font-geist-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace)",
                fontSize: "sm",
                lineHeight: "sm",
                color: "fg",
              }
            : {
                fontFamily:
                  "Roboto, var(--font-geist-sans, Arial, Helvetica, sans-serif)",
                fontStyle: "normal",
                fontWeight: 400,
                fontSize: "15px",
                lineHeight: "24px",
                color: "textPrimary",
              };

  const clampStyles: SystemStyleObject =
    typeof lineClamp === "number" && lineClamp > 0
      ? {
          lineClamp,
        }
      : {};

  const truncateStyles: SystemStyleObject =
    truncate && !lineClamp
      ? {
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }
      : {};

  return {
    margin: 0,
    minWidth: 0,
    ...sizeStyles,

    fontWeight: fontWeightByWeight[weight],

    ...(align ? { textAlign: align } : null),
    ...(transform ? { textTransform: transform } : null),

    ...variantStyles,
    ...(color ? { color } : null),

    ...clampStyles,
    ...truncateStyles,
  };
}

export default function Text<T extends ElementType = "p">(props: TextProps<T>) {
  const {
    as,
    className,
    style,
    children,

    variant = "body",
    size = "md",
    weight = "regular",

    align,
    transform,

    truncate,
    lineClamp,

    color,
    css: cssProp,

    ...rest
  } = props;

  const Component = (as ?? defaultTagByVariant[variant] ?? "p") as ElementType;

  const computedClassName = cx(
    css(
      getTextStyles({
        variant,
        size,
        weight,
        align,
        transform,
        truncate,
        lineClamp,
        color,
      }),
      cssProp ?? {},
    ),
    className,
  );

  return (
    <Component className={computedClassName} style={style} {...rest}>
      {children}
    </Component>
  );
}
