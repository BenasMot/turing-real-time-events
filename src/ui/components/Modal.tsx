"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { css } from "../styled-system/css";

export interface ModalProps {
  isOpen?: boolean;
  onEscClick: () => void;
  onOffClick: () => void;
  children: ReactNode;
}

function getModalRoot(): HTMLElement | null {
  return document.getElementById("modal-root");
}

export default function Modal(props: ModalProps) {
  const { isOpen = false, onEscClick, onOffClick, children } = props;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onEscClick();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onEscClick]);

  if (!isOpen) return null;

  const root = getModalRoot();
  if (!root) return null;

  const overlayClassName = css({
    position: "fixed",
    inset: 0,
    zIndex: 100000,

    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    padding: "10px",
    gap: "10px",

    background: "#131313",
    opacity: 0.7,
  });

  const contentWrapClassName = css({
    position: "fixed",
    inset: 0,
    zIndex: 100001,

    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "10px",

    pointerEvents: "none",
  });

  const contentClassName = css({
    pointerEvents: "auto",
  });

  const handleOverlayMouseDown: MouseEventHandler<HTMLDivElement> = (e) => {
    if (e.target !== e.currentTarget) return;
    onOffClick();
  };

  return createPortal(
    <>
      <div className={overlayClassName} onMouseDown={handleOverlayMouseDown} />
      <div className={contentWrapClassName} aria-modal="true" role="dialog">
        <div className={contentClassName}>{children}</div>
      </div>
    </>,
    root,
  );
}
