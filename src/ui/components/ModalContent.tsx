"use client";

import type {
  ButtonHTMLAttributes,
  CSSProperties,
  PropsWithChildren,
  ReactNode,
} from "react";
import { useMemo } from "react";
import { css } from "../styled-system/css";
import { cx } from "@/utils/cx";

export interface ModalContentProps extends PropsWithChildren {
  className?: string;
  style?: CSSProperties;

  title?: ReactNode;
  onClose?: () => void;
}

export interface ModalHeaderProps extends PropsWithChildren {
  className?: string;
  style?: CSSProperties;

  onClose?: () => void;
  closeButtonAriaLabel?: string;

  rightSlot?: ReactNode;
}

export interface ModalBodyProps extends PropsWithChildren {
  className?: string;
  style?: CSSProperties;
}

export interface ModalCloseButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  className?: string;
}

export function ModalCloseButton(props: ModalCloseButtonProps) {
  const { className, ...rest } = props;

  const btnClassName = cx(
    css({
      appearance: "none",
      WebkitAppearance: "none",
      border: 0,
      background: "transparent",
      color: "textPrimary",
      cursor: "pointer",
      userSelect: "none",

      width: "36px",
      height: "36px",
      display: "grid",
      placeItems: "center",

      opacity: 0.7,
      _hover: { opacity: 1 },
      _active: { opacity: 0.9 },

      _focusVisible: {
        outlineWidth: "2px",
        outlineStyle: "solid",
        outlineColor: "focusRing",
        outlineOffset: "2px",
      },
    }),
    className,
  );

  return (
    <button type="button" className={btnClassName} {...rest}>
      <span
        aria-hidden="true"
        className={css({
          fontSize: "28px",
          lineHeight: "28px",
          fontWeight: 400,
        })}
      >
        ×
      </span>
    </button>
  );
}

export function ModalHeader(props: ModalHeaderProps) {
  const {
    className,
    style,
    children,
    onClose,
    closeButtonAriaLabel = "Close modal",
    rightSlot,
  } = props;

  const headerClassName = cx(
    css({
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",

      paddingTop: "10px",
      paddingRight: "10px",
      paddingBottom: 0,
      paddingLeft: "16px",
      gap: "10px",

      width: "600px",
      height: "44px",

      background: "bg",

      borderTopWidth: "1px",
      borderRightWidth: "1px",
      borderBottomWidth: 0,
      borderLeftWidth: "1px",
      borderStyle: "solid",
      borderColor: "surface2",

      borderTopLeftRadius: "6px",
      borderTopRightRadius: "6px",
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,

      position: "relative",
    }),
    className,
  );

  const closeWrapClassName = css({
    position: "absolute",
    top: "6px",
    right: "6px",
  });

  return (
    <div className={headerClassName} style={style}>
      <div className={css({ width: "100%", paddingRight: "44px" })}>
        {children}
      </div>

      <div className={closeWrapClassName}>
        {rightSlot}
        {onClose ? (
          <ModalCloseButton
            aria-label={closeButtonAriaLabel}
            onClick={onClose}
          />
        ) : null}
      </div>
    </div>
  );
}

export function ModalBody(props: ModalBodyProps) {
  const { className, style, children } = props;

  const bodyClassName = cx(
    css({
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",

      paddingTop: 0,
      paddingRight: "24px",
      paddingBottom: "40px",
      paddingLeft: "24px",
      gap: "40px",

      width: "600px",
      minHeight: "191px",

      background: "bg",

      borderTopWidth: 0,
      borderRightWidth: "1px",
      borderBottomWidth: "1px",
      borderLeftWidth: "1px",
      borderStyle: "solid",
      borderColor: "surface2",

      borderTopLeftRadius: 0,
      borderTopRightRadius: 0,
      borderBottomLeftRadius: "6px",
      borderBottomRightRadius: "6px",
    }),
    className,
  );

  return (
    <div className={bodyClassName} style={style}>
      {children}
    </div>
  );
}

export default function ModalContent(props: ModalContentProps) {
  const { className, style, title, onClose, children } = props;

  const wrapperClassName = useMemo(
    () =>
      cx(
        css({
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          padding: 0,

          width: "600px",

          filter: "drop-shadow(0px 0px 60px rgba(0, 0, 0, 0.35))",
        }),
        className,
      ),
    [className],
  );

  return (
    <div className={wrapperClassName} style={style}>
      <ModalHeader onClose={onClose}>
        {title ? (
          <div
            className={css({
              color: "textPrimary",
              fontFamily:
                "Roboto, var(--font-geist-sans, Arial, Helvetica, sans-serif)",
              fontWeight: 500,
              fontSize: "30px",
              lineHeight: "38px",
            })}
          >
            {title}
          </div>
        ) : null}
      </ModalHeader>

      <ModalBody>{children}</ModalBody>
    </div>
  );
}

ModalContent.Header = ModalHeader;
ModalContent.Body = ModalBody;
ModalContent.CloseButton = ModalCloseButton;
