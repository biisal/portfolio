import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const THEME_KEY = "theme";
const EVENT = "theme-change";

/**
 * Inline script for <head>: dark is the default (class="dark" on <html>).
 * Removes it before first paint when the visitor picked light mode.
 */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

const read = (): Theme =>
  typeof document !== "undefined" &&
  !document.documentElement.classList.contains("dark")
    ? "light"
    : "dark";

const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_KEY) {
      const next: Theme = e.newValue === "light" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
};

/** Active theme. Defaults to "dark" during server rendering. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "dark");
}
