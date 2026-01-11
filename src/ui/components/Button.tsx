import * as React from "react";
import type { ComponentPropsWithoutRef } from "react";
import { css } from "../styled-system/css";
import type { SystemStyleObject } from "../styled-system/types/system-types";
import { cx } from "@/utils/cx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

type BaseButtonProps = {
  className?: string;
  style?: React.CSSProperties;

  variant?: ButtonVariant;
  size?: ButtonSize;

  disabled?: boolean;

  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;

  children?: React.ReactNode;

  css?: SystemStyleObject;
};

type ButtonAsButton = BaseButtonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseButtonProps | "type"> & {
    href?: never;
    onClick?: ComponentPropsWithoutRef<"button">["onClick"];
    type?: ComponentPropsWithoutRef<"button">["type"];
  };

type ButtonAsLink = BaseButtonProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof BaseButtonProps> & {
    href: string;
    onClick?: never;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function getSizeStyles(size: ButtonSize): SystemStyleObject {
  switch (size) {
    case "sm":
      return {
        height: "32px",
        padding: "8px 12px",
        fontSize: "sm",
        lineHeight: "sm",
      };
    case "md":
    default:
      return {
        height: "36px",
        padding: "8px 12px",
        fontSize: "md",
        lineHeight: "md",
      };
  }
}

function getVariantStyles(variant: ButtonVariant): SystemStyleObject {
  switch (variant) {
    case "danger":
      return {
        backgroundColor: "danger",
        color: "textPrimary",
      };
    case "ghost":
      return {
        backgroundColor: "transparent",
        color: "textPrimary",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "borderSubtle",
      };
    case "secondary":
      return {
        backgroundColor: "surface3",
        color: "textPrimary",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "borderSubtle",
      };
    case "primary":
    default:
      return {
        backgroundColor: "accent",
        color: "textPrimary",
      };
  }
}

function getInteractiveStyles(opts: {
  variant: ButtonVariant;
  disabled?: boolean;
}): SystemStyleObject {
  const { variant, disabled } = opts;

  if (disabled) {
    return {
      opacity: 0.45,
      cursor: "not-allowed",
    };
  }

  const hover: SystemStyleObject =
    variant === "ghost"
      ? { backgroundColor: "rgba(255, 255, 255, 0.04)" }
      : variant === "secondary"
        ? { filter: "brightness(1.05)" }
        : variant === "danger"
          ? { filter: "brightness(1.05)" }
          : { filter: "brightness(1.05)" };

  const active: SystemStyleObject =
    variant === "ghost"
      ? { backgroundColor: "rgba(255, 255, 255, 0.06)" }
      : { filter: "brightness(0.98)" };

  return {
    cursor: "pointer",
    userSelect: "none",
    _hover: hover,
    _active: active,
  };
}

function getBaseStyles(opts: {
  variant: ButtonVariant;
  size: ButtonSize;
  disabled?: boolean;
}): SystemStyleObject {
  const { variant, size, disabled } = opts;

  return {
    appearance: "none",
    WebkitAppearance: "none",
    border: 0,
    textDecoration: "none",

    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",

    borderRadius: "4px",

    fontFamily: "var(--font-geist-sans, Arial, Helvetica, sans-serif)",
    fontWeight: 500,
    fontSize: "18px",
    lineHeight: "20px",

    minWidth: 0,
    whiteSpace: "nowrap",

    transitionProperty: "filter, background-color, border-color, opacity",
    transitionDuration: "150ms",
    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",

    ...getSizeStyles(size),
    ...getVariantStyles(variant),
    ...getInteractiveStyles({ variant, disabled }),
  };
}

function isLinkProps(props: ButtonProps): props is ButtonAsLink {
  return typeof (props as ButtonAsLink).href === "string";
}

export default function Button(props: ButtonProps) {
  const {
    className,
    style,
    children,
    variant = "primary",
    size = "md",
    disabled,
    leftIcon,
    rightIcon,
    css: cssProp,
    ...rest
  } = props as ButtonProps & Record<string, unknown>;

  const computedClassName = cx(
    css({
      ...getBaseStyles({ variant, size, disabled }),
      ...(cssProp ?? null),
    }),
    className,
  );

  const content = (
    <>
      {leftIcon ? <span aria-hidden="true">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span aria-hidden="true">{rightIcon}</span> : null}
    </>
  );

  if (isLinkProps(props)) {
    const { href, ...anchorRest } = rest as Omit<
      ButtonAsLink,
      keyof BaseButtonProps
    >;

    const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
      if (disabled) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    return (
      <a
        href={href}
        className={computedClassName}
        style={style}
        aria-disabled={disabled ? true : undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={handleClick}
        {...anchorRest}
      >
        {content}
      </a>
    );
  }

  const buttonRest = rest as Omit<ButtonAsButton, keyof BaseButtonProps>;

  return (
    <button
      type={buttonRest.type ?? "button"}
      className={computedClassName}
      style={style}
      disabled={disabled}
      {...buttonRest}
    >
      {content}
    </button>
  );
}
