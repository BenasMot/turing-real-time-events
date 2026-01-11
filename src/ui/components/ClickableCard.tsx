import * as React from "react";
import type { ComponentPropsWithoutRef } from "react";
import type { SystemStyleObject } from "../styled-system/types/system-types";
import Card from "./Card";

type BaseClickableCardProps = {
  disabled?: boolean;
};

type ClickableCardAsButton = BaseClickableCardProps &
  Omit<ComponentPropsWithoutRef<typeof Card>, "as"> & {
    as?: "button";
    href?: never;
    onClick?: ComponentPropsWithoutRef<"button">["onClick"];
    type?: ComponentPropsWithoutRef<"button">["type"];
  };

type ClickableCardAsLink = BaseClickableCardProps &
  Omit<ComponentPropsWithoutRef<typeof Card>, "as"> & {
    as?: "a";
    href: string;
    onClick?: never;
  };

export type ClickableCardProps = ClickableCardAsButton | ClickableCardAsLink;

function isLinkProps(props: ClickableCardProps): props is ClickableCardAsLink {
  return typeof (props as ClickableCardAsLink).href === "string";
}

export default function ClickableCard(props: ClickableCardProps) {
  const {
    disabled,
    css: cssProp,
    ...rest
  } = props as ClickableCardProps & {
    css?: SystemStyleObject;
  };

  const interactiveCss: SystemStyleObject = {
    cursor: disabled ? "not-allowed" : "pointer",
    userSelect: "none",
    opacity: disabled ? 0.6 : 1,
    ...(disabled ? null : { _hover: { filter: "brightness(1.05)" } }),
    _active: disabled ? undefined : { filter: "brightness(0.98)" },
    _focusVisible: {
      outlineWidth: "2px",
      outlineStyle: "solid",
      outlineColor: "focusRing",
      outlineOffset: "2px",
    },
  };

  if (isLinkProps(props)) {
    const { href, ...anchorRest } = rest as Omit<
      ClickableCardAsLink,
      "disabled"
    >;

    const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
      if (disabled) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    return (
      <Card
        as="a"
        href={href}
        aria-disabled={disabled ? true : undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={handleClick}
        {...anchorRest}
        css={{
          ...interactiveCss,
          ...(cssProp ?? {}),
        }}
      />
    );
  }

  const { onClick, type, ...buttonRest } = rest as Omit<
    ClickableCardAsButton,
    "disabled"
  >;

  return (
    <Card
      as="button"
      type={type ?? "button"}
      disabled={disabled}
      onClick={onClick}
      {...buttonRest}
      css={{
        ...interactiveCss,
        ...(cssProp ?? {}),
      }}
    />
  );
}
