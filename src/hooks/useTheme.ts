import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return true;
  // The inline script in index.html has already resolved the theme and set the
  // class, so read back from the DOM rather than recomputing and risking a
  // mismatch between the pre-paint value and React's first render.
  return document.documentElement.classList.contains('dark');
}

/**
 * Dark is the site's default. The OS `prefers-color-scheme` setting is
 * deliberately NOT followed — a visitor on a light-mode machine should still
 * land on the dark design. Once they use the toggle, that choice is stored
 * and wins from then on.
 */
export function useTheme() {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);

  // Keep the class in sync with state. No persistence here: writing on mount
  // would stamp a stored preference on visitors who never touched the toggle.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        /* Private mode can reject writes; the in-memory theme still applies. */
      }
      return next;
    });
  }, []);

  return { isDark, toggleTheme };
}
