import type {
  CSSProperties,
  ComponentPropsWithoutRef,
  ElementType,
} from "react";
import type { SystemStyleObject } from "../styled-system/types/system-types";
import Box from "./Box";

type CardVariant = "default" | "surface" | "elevated" | "outline";
type CardPadding = "none" | "sm" | "md" | "lg";

type AsProp<T extends ElementType> = { as?: T };

type CardOwnProps = {
  className?: string;
  style?: CSSProperties;

  variant?: CardVariant;
  padding?: CardPadding;
  radius?: SystemStyleObject["borderRadius"];

  border?: boolean;

  css?: SystemStyleObject;
};

export type CardProps<T extends ElementType = "div"> = AsProp<T> &
  CardOwnProps &
  Omit<ComponentPropsWithoutRef<T>, keyof CardOwnProps | "as" | "style">;

function getPaddingStyles(padding: CardPadding): SystemStyleObject {
  switch (padding) {
    case "none":
      return {};
    case "sm":
      return { padding: "8px" };
    case "lg":
      return { padding: "72px 139px" };
    case "md":
    default:
      return { padding: "16px" };
  }
}

function getVariantStyles(variant: CardVariant): SystemStyleObject {
  switch (variant) {
    case "default":
      return {
        backgroundColor: "cardBg",
        color: "cardFg",
      };
    case "elevated":
      return {
        backgroundColor: "surface3",
        boxShadow: "elevated",
      };
    case "outline":
      return {
        backgroundColor: "surface2",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "borderSubtle",
      };
    case "surface":
    default:
      return {
        backgroundColor: "surface3",
      };
  }
}

export default function Card<T extends ElementType = "div">(
  props: CardProps<T>,
) {
  const {
    as,
    className,
    style,
    children,

    variant = "default",
    padding = "md",
    radius = "6px",
    border,

    css: cssProp,

    ...rest
  } = props;

  const variantStyles = getVariantStyles(variant);
  const paddingStyles = getPaddingStyles(padding);

  const borderStyles: SystemStyleObject | null = border
    ? {
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "borderSubtle",
      }
    : null;

  return (
    <Box
      as={(as ?? "div") as ElementType}
      className={className}
      style={style}
      css={{
        textAlign: "start",
        borderRadius: radius,
        ...variantStyles,
        ...(borderStyles ?? {}),
        ...paddingStyles,
        ...(cssProp ?? {}),
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}
