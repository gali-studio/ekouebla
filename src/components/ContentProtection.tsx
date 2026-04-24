import { useEffect } from "react";

/**
 * Disables right-click, common save/copy keyboard shortcuts, and drag events
 * across the site to discourage casual download/copy of media and text.
 * Note: this is a deterrent — not a security mechanism.
 */
const ContentProtection = () => {
  useEffect(() => {
    const blockContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const blockDrag = (e: DragEvent) => {
      e.preventDefault();
    };

    const blockKeys = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      // Allow copy in editable fields
      if (isEditable) return;

      // Block Ctrl/Cmd + S, U, C, X, P, A
      if ((e.ctrlKey || e.metaKey) && ["s", "u", "c", "x", "p", "a"].includes(key)) {
        e.preventDefault();
      }

      // Block F12 / DevTools shortcut
      if (key === "f12") {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", blockContextMenu);
    document.addEventListener("dragstart", blockDrag);
    document.addEventListener("keydown", blockKeys);

    return () => {
      document.removeEventListener("contextmenu", blockContextMenu);
      document.removeEventListener("dragstart", blockDrag);
      document.removeEventListener("keydown", blockKeys);
    };
  }, []);

  return null;
};

export default ContentProtection;
