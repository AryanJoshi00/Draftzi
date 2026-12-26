import { useEffect } from "react";

// Calls onEscape when Esc is pressed while a dialog is open
export const useEscape = (isOpen, onEscape) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => { if (e.key === "Escape") onEscape(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });
};
