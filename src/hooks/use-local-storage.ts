import { useSyncExternalStore } from "react";

// Tell React when localStorage changes
function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("local-storage", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("local-storage", onChange);
  };
}

// Like useState, but the value survives a page refresh
export function useLocalStorage<T>(key: string, initialValue: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key), // in the browser
    () => null, // on the server there is no localStorage
  );
  const value: T = raw === null ? initialValue : JSON.parse(raw);

  function setValue(next: T) {
    localStorage.setItem(key, JSON.stringify(next));
    window.dispatchEvent(new Event("local-storage"));
  }

  return [value, setValue] as const;
}
