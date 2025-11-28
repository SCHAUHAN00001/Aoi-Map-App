import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initial: T) {
  // Load from localStorage safely
  const readValue = () => {
    if (typeof window === "undefined") return initial; // SSR or Playwright init
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initial;
    } catch {
      return initial;
    }
  };

  // State initializer
  const [state, setState] = useState<T>(readValue);

  // Sync changes to localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // storage full, or disabled — ignore
    }
  }, [key, state]);

  return [state, setState] as const;
}
