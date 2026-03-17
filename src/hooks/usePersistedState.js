import { useState, useCallback } from "react";

/**
 * Like useState but persists to localStorage.
 * Falls back gracefully if storage is unavailable.
 */
export function usePersistedState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setPersistedValue = useCallback(
    (updater) => {
      setValue((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        try {
          localStorage.setItem(key, JSON.stringify(next));
        } catch {
          // Storage full or unavailable — state still works in memory
        }
        return next;
      });
    },
    [key]
  );

  return [value, setPersistedValue];
}
