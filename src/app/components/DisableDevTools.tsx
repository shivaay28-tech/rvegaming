"use client";

import { useEffect } from "react";

export default function DisableDevTools() {
  useEffect(() => {
    /* ── 1. Disable right-click context menu ── */
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();

    /* ── 2. Block DevTools keyboard shortcuts ── */
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      const ctrl = e.ctrlKey || e.metaKey;
      const shift = e.shiftKey;

      // F12
      if (key === "F12") { e.preventDefault(); return; }

      // Ctrl+Shift+I / Ctrl+Shift+J / Ctrl+Shift+C / Ctrl+Shift+K (Firefox)
      if (ctrl && shift && ["I", "i", "J", "j", "C", "c", "K", "k"].includes(key)) {
        e.preventDefault();
        return;
      }

      // Ctrl+U (view source)
      if (ctrl && (key === "U" || key === "u")) {
        e.preventDefault();
        return;
      }

      // Ctrl+Shift+E (Firefox network)
      if (ctrl && shift && (key === "E" || key === "e")) {
        e.preventDefault();
        return;
      }
    };

    /* ── 3. Detect DevTools open via window size difference ── */
    const THRESHOLD = 160;
    let devToolsOpen = false;

    const detectDevTools = () => {
      const widthDiff  = window.outerWidth  - window.innerWidth;
      const heightDiff = window.outerHeight - window.innerHeight;

      if (widthDiff > THRESHOLD || heightDiff > THRESHOLD) {
        if (!devToolsOpen) {
          devToolsOpen = true;
          // Clear the page body while DevTools is open
          document.body.innerHTML = "";
          document.title = "";
        }
      } else {
        devToolsOpen = false;
      }
    };

    const interval = setInterval(detectDevTools, 1000);

    /* ── 4. Disable text selection via JS (optional hardening) ── */
    const handleSelectStart = (e: Event) => e.preventDefault();

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("selectstart", handleSelectStart);

    return () => {
      clearInterval(interval);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("selectstart", handleSelectStart);
    };
  }, []);

  return null;
}
