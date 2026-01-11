import * as React from "react";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cx } from "@/utils/cx";
import type { SystemStyleObject } from "../styled-system/types/system-types";
import { css } from "../styled-system/css";

type AsProp<T extends ElementType> = { as?: T };

type BoxOwnProps = {
  className?: string;
  style?: React.CSSProperties;

  flex?: boolean;
  direction?: "row" | "column" | "row-reverse" | "column-reverse";
  align?: SystemStyleObject["alignItems"];
  justify?: SystemStyleObject["justifyContent"];
  wrap?: SystemStyleObject["flexWrap"];
  gap?: SystemStyleObject["gap"];

  minWidth?: SystemStyleObject["minWidth"];

  debugOutline?: boolean;

  css?: SystemStyleObject;
};

export type BoxProps<T extends ElementType = "div"> = AsProp<T> &
  BoxOwnProps &
  Omit<ComponentPropsWithoutRef<T>, keyof BoxOwnProps | "as" | "style">;

export default function Box<T extends ElementType = "div">(props: BoxProps<T>) {
  const {
    as,
    className,
    style,
    children,

    flex,
    direction,
    align,
    justify,
    wrap,
    gap,

    minWidth = 0,

    debugOutline,

    css: cssProp,

    ...rest
  } = props;

  const Component = (as ?? "div") as ElementType;

  const computedClassName = cx(
    css({
      boxSizing: "border-box",
      ...(minWidth != null ? { minWidth } : null),

      ...(flex
        ? {
            display: "flex",
            flex: "1 1 auto",
          }
        : null),

      ...(direction ? { flexDirection: direction } : null),
      ...(align ? { alignItems: align } : null),
      ...(justify ? { justifyContent: justify } : null),
      ...(wrap ? { flexWrap: wrap } : null),
      ...(gap != null ? { gap } : null),

      ...(debugOutline
        ? {
            outlineWidth: "1px",
            outlineStyle: "solid",
            outlineColor: "rgba(255, 255, 255, 0.2)",
          }
        : null),

      ...(cssProp ?? null),
    }),
    className,
  );

  return (
    <Component className={computedClassName} style={style} {...rest}>
      {children}
    </Component>
  );
}
