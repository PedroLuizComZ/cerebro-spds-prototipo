import { THEME_STORAGE_KEY, ThemeChoice, applyTheme, readStoredTheme } from './theme';

/**
 * The theme lives in `localStorage`, which is an external system — so it is read with
 * `useSyncExternalStore` rather than mirrored into state inside an effect. That also makes
 * the choice consistent across tabs for free, via the `storage` event.
 */
const THEME_CHANGE_EVENT = 'son:theme-change';

export function subscribeToTheme(onChange: () => void): () => void {
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function getThemeSnapshot(): ThemeChoice {
  return readStoredTheme(window.localStorage);
}

/** The server cannot know the preference; the inline bootstrap script settles it before paint. */
export function getThemeServerSnapshot(): ThemeChoice {
  return 'system';
}

export function setTheme(choice: ThemeChoice): void {
  window.localStorage.setItem(THEME_STORAGE_KEY, choice);
  applyTheme(document.documentElement, choice);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}
