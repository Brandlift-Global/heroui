import {Moon, Sun} from "@gravity-ui/icons";
import {ToggleButton} from "@heroui/react";
import {useSyncExternalStore} from "react";

import {cx} from "./ui";

export type Theme = "light" | "dark";

const STORAGE_KEY = "bl-theme";
const CHANGE_EVENT = "bl-theme-change";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Inlined in <head> before the stylesheet, so the saved (or system) theme is on <html> before
 * the first paint and there is no light flash for dark-mode visitors.
 */
export const THEME_BOOT_SCRIPT = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("${DARK_QUERY}").matches?"dark":"light";var d=document.documentElement;d.setAttribute("data-theme",t);d.classList.toggle("dark",t==="dark")}catch(e){}})();`;

const savedTheme = (): Theme | null => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);

    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
};

const currentTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

const paint = (theme: Theme) => {
  const root = document.documentElement;

  root.setAttribute("data-theme", theme);
  root.classList.toggle("dark", theme === "dark");
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

/** Switch themes with a soft cross-fade where supported (skipped for reduced motion). */
export const setTheme = (theme: Theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode: the choice still applies to this page view.
  }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduce && "startViewTransition" in document)
    document.startViewTransition(() => paint(theme));
  else paint(theme);
};

/** Follow the OS setting until the visitor picks a theme, and keep open tabs in sync. */
export const initTheme = () => {
  matchMedia(DARK_QUERY).addEventListener("change", (event) => {
    if (!savedTheme()) paint(event.matches ? "dark" : "light");
  });
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY)
      paint(savedTheme() ?? (matchMedia(DARK_QUERY).matches ? "dark" : "light"));
  });
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGE_EVENT, onChange);

  return () => window.removeEventListener(CHANGE_EVENT, onChange);
};

/** Server render assumes light; the client reads the real theme right after hydration. */
export const useTheme = () => useSyncExternalStore<Theme>(subscribe, currentTheme, () => "light");

/**
 * Header control: a pressed/unpressed icon toggle ("Dark mode", aria-pressed). Both icons are
 * rendered and CSS shows the right one, so it is correct before hydration too.
 */
export const ThemeToggle = ({
  className,
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "onDark";
}) => {
  const theme = useTheme();

  return (
    <ToggleButton
      isIconOnly
      aria-label="Dark mode"
      className={cx(
        "rounded-xl",
        tone === "onDark" ? "border border-white/15 text-white/85" : "text-body",
        className,
      )}
      isSelected={theme === "dark"}
      size="sm"
      variant="ghost"
      onChange={(dark) => setTheme(dark ? "dark" : "light")}
    >
      <Moon aria-hidden="true" className="bl-theme-icon--moon" height={17} width={17} />
      <Sun aria-hidden="true" className="bl-theme-icon--sun" height={17} width={17} />
    </ToggleButton>
  );
};
