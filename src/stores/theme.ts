import { persistentAtom } from "@nanostores/persistent";

export type Theme = "light" | "dark";

export const themeStore = persistentAtom<Theme>("theme", "dark");

/**
 @returns The current theme, either "light" or "dark".
*/
export function getCurrentTheme(): Theme {
  return themeStore.get();
}

/**
  @param theme - The theme to apply, either "light" or "dark".
*/
export function applyTheme(theme: Theme) {
  themeStore.set(theme);
}

/**
  Toggles the current theme between "light" and "dark".
*/
export function toggleTheme() {
  const currentTheme = themeStore.get();
  const newTheme = currentTheme === "light" ? "dark" : "light";
  themeStore.set(newTheme);
}
