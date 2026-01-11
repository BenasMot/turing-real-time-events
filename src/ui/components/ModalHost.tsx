"use client";

import * as React from "react";

export default function ModalHost() {
  React.useEffect(() => {
    const existing = document.getElementById("modal-root");
    if (existing) return;

    const el = document.createElement("div");
    el.id = "modal-root";
    el.setAttribute("data-ui", "modal-root");

    // Keep the host out of normal layout flow; the modal itself will position fixed.
    el.style.position = "relative";
    el.style.zIndex = "9999";

    document.body.appendChild(el);

    return () => {
      el.remove();
    };
  }, []);

  return null;
}
