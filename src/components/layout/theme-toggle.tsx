'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { ThemeChoice, nextTheme } from '@/lib/theme';
import {
  getThemeServerSnapshot,
  getThemeSnapshot,
  setTheme,
  subscribeToTheme,
} from '@/lib/theme-store';

export const THEME_LABELS: Readonly<Record<ThemeChoice, string>> = {
  system: 'Tema: sistema',
  light: 'Tema: claro',
  dark: 'Tema: escuro',
};

const ICONS: Readonly<Record<ThemeChoice, typeof Sun>> = {
  system: Monitor,
  light: Sun,
  dark: Moon,
};

export function ThemeToggle() {
  const choice = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getThemeServerSnapshot);

  const handleClick = (): void => setTheme(nextTheme(choice));
  const Icon = ICONS[choice];

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={THEME_LABELS[choice]}
      title={THEME_LABELS[choice]}
      className="touch-target flex items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
    >
      <Icon aria-hidden="true" size={18} />
    </button>
  );
}
