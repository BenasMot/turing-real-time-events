import * as React from "react";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cx } from "@/utils/cx";
import { css } from "../styled-system/css";
import type { SystemStyleObject } from "../styled-system/types/system-types";

export type LabelKind = "neutral" | "info" | "success" | "warning" | "danger";
export type LabelSize = "sm" | "md";

type AsProp<T extends ElementType> = { as?: T };

type LabelOwnProps = {
  className?: string;
  style?: React.CSSProperties;

  text?: string;
  children?: React.ReactNode;

  kind?: LabelKind;
  size?: LabelSize;

  muted?: boolean;
  transform?: SystemStyleObject["textTransform"];

  title?: string;

  css?: SystemStyleObject;
};

export type LabelProps<T extends ElementType = "span"> = AsProp<T> &
  LabelOwnProps &
  Omit<
    ComponentPropsWithoutRef<T>,
    keyof LabelOwnProps | "as" | "style" | "children"
  >;

function getKindStyles(kind: LabelKind): SystemStyleObject {
  switch (kind) {
    case "danger":
      return { color: "danger" };
    case "warning":
      return { color: "warning" };
    case "success":
      return { color: "#6ee7b7" };
    case "info":
      return { color: "focusRing" };
    case "neutral":
    default:
      return { color: "textSecondary" };
  }
}

function getSizeStyles(size: LabelSize): SystemStyleObject {
  switch (size) {
    case "md":
      return {
        fontSize: "sm",
        lineHeight: "sm",
      };
    case "sm":
    default:
      return {
        fontSize: "sm",
        lineHeight: "sm",
      };
  }
}

export default function Label<T extends ElementType = "span">(
  props: LabelProps<T>,
) {
  const {
    as,
    className,
    style,

    text,
    children,

    kind = "neutral",
    size = "sm",

    muted,
    transform,

    title,

    css: cssProp,

    ...rest
  } = props;

  const Component = (as ?? "span") as ElementType;

  const content = children ?? text;

  const computedClassName = cx(
    css({
      display: "inline",
      maxWidth: "100%",

      fontFamily: "var(--font-geist-sans, Arial, Helvetica, sans-serif)",
      fontWeight: 400,

      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",

      ...(muted ? { opacity: 0.5 } : null),
      ...(transform ? { textTransform: transform } : null),

      ...getSizeStyles(size),
      ...getKindStyles(kind),

      ...(cssProp ?? null),
    }),
    className,
  );

  return (
    <Component
      className={computedClassName}
      style={style}
      title={title}
      {...rest}
    >
      {content}
    </Component>
  );
}
