'use client';

import { useLayoutEffect, useState, useSyncExternalStore } from 'react';

type ThemePreference = 'system' | 'light' | 'dark';
type ThemeSnapshot = ThemePreference | 'pending';

const themeOptions: ReadonlyArray<{
  value: ThemePreference;
  label: string;
}> = [
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' },
  { value: 'dark', label: 'Dark' },
];

function ThemeIcon({ theme }: { theme: ThemePreference }) {
  return (
    <svg
      aria-hidden="true"
      className="theme-control__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {theme === 'light' && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </>
      )}
      {theme === 'system' && (
        <>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8m-4-4v4" />
        </>
      )}
      {theme === 'dark' && (
        <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
      )}
    </svg>
  );
}

const themeStorageKey = 'kelly-gibbens-theme';
const subscribers = new Set<() => void>();
let themeSnapshot: ThemeSnapshot = 'pending';

function readStoredPreference(): ThemePreference {
  try {
    const storedPreference = window.sessionStorage.getItem(themeStorageKey);
    if (storedPreference === 'light' || storedPreference === 'dark') {
      return storedPreference;
    }
  } catch (error) {
    console.error('Unable to read the current-session theme preference.', error);
  }

  return 'system';
}

function subscribeToTheme(listener: () => void) {
  subscribers.add(listener);

  if (themeSnapshot === 'pending') {
    themeSnapshot = readStoredPreference();
    listener();
  }

  return () => subscribers.delete(listener);
}

function getThemeSnapshot() {
  return themeSnapshot;
}

function getServerThemeSnapshot(): ThemeSnapshot {
  return 'pending';
}

function updateThemeSnapshot(preference: ThemePreference) {
  themeSnapshot = preference;
  subscribers.forEach((listener) => listener());
}

function applyTheme(preference: ThemePreference) {
  const root = document.documentElement;
  root.classList.toggle('light', preference === 'light');
  root.classList.toggle('dark', preference === 'dark');
}

export default function ThemeControl() {
  const snapshot = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const ready = snapshot !== 'pending';
  const preference = ready ? snapshot : 'system';
  const [storageError, setStorageError] = useState(false);

  useLayoutEffect(() => {
    try {
      if (preference !== 'system') {
        applyTheme(preference);
      }
    } catch (error) {
      console.error('Unable to apply the current-session theme preference.', error);
    }
  }, [preference]);

  function selectTheme(nextPreference: ThemePreference) {
    applyTheme(nextPreference);

    try {
      if (nextPreference === 'system') {
        window.sessionStorage.removeItem(themeStorageKey);
      } else {
        window.sessionStorage.setItem(themeStorageKey, nextPreference);
      }
      setStorageError(false);
    } catch (error) {
      console.error('Unable to save the current-session theme preference.', error);
      setStorageError(true);
    } finally {
      updateThemeSnapshot(nextPreference);
    }
  }

  return (
    <fieldset
      className="theme-control"
      aria-hidden={!ready}
      data-ready={ready}
    >
      <legend className="sr-only">Color theme</legend>
      <div className="theme-control__options">
        {themeOptions.map(({ value, label }) => {
          const selected = preference === value;
          return (
            <label className="theme-control__option" key={value} title={label}>
              <input
                type="radio"
                name="color-theme"
                value={value}
                checked={selected}
                onChange={() => selectTheme(value)}
              />
              <span className="theme-control__label">
                <ThemeIcon theme={value} />
                <span className="sr-only">{label}</span>
              </span>
            </label>
          );
        })}
      </div>
      <span className="sr-only" role="status">
        {storageError
          ? 'Theme changed, but this browser could not save the choice for this session.'
          : ''}
      </span>
    </fieldset>
  );
}
