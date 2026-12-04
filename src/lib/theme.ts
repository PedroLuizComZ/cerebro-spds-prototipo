export const THEME_STORAGE_KEY = 'spds-theme';

export type ThemeChoice = 'light' | 'dark' | 'system';

export function isThemeChoice(value: unknown): value is ThemeChoice {
  return value === 'light' || value === 'dark' || value === 'system';
}

export function readStoredTheme(storage: Pick<Storage, 'getItem'>): ThemeChoice {
  const stored = storage.getItem(THEME_STORAGE_KEY);
  return isThemeChoice(stored) ? stored : 'system';
}

/**
 * `system` removes the attribute entirely rather than resolving it here, so the CSS
 * `prefers-color-scheme` block stays in charge and follows the OS live.
 */
export function applyTheme(root: { dataset: DOMStringMap }, choice: ThemeChoice): void {
  if (choice === 'system') {
    delete root.dataset.theme;
    return;
  }
  root.dataset.theme = choice;
}

export function nextTheme(current: ThemeChoice): ThemeChoice {
  if (current === 'system') return 'light';
  return current === 'light' ? 'dark' : 'system';
}

/**
 * Runs before paint to stop a dark-mode user seeing a white flash. Inlined as a string
 * because it must execute before React hydrates.
 */
export const THEME_BOOTSTRAP_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}})();`;
