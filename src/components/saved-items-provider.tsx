"use client";
import { createContext, use } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { Listing } from "@/lib/data";

type SavedItems = { items: Listing[]; toggle: (listing: Listing) => void };

// Context = a shared box that any component can read
const SavedContext = createContext<SavedItems | null>(null);

export function SavedItemsProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useLocalStorage<Listing[]>("campusmart:saved", []);

  function toggle(listing: Listing) {
    const exists = items.some((i) => i.id === listing.id);
    // filter and [...] make a NEW array, so we never mutate state
    setItems(exists ? items.filter((i) => i.id !== listing.id) : [...items, listing]);
  }

  return <SavedContext value={{ items, toggle }}>{children}</SavedContext>;
}

export function useSavedItems() {
  const context = use(SavedContext);
  if (!context) throw new Error("SavedItemsProvider is missing");
  return context;
}
