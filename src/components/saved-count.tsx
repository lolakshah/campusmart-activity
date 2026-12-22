"use client";
import { useSavedItems } from "@/components/saved-items-provider";

export function SavedCount() {
  const { items } = useSavedItems();
  return <p>Saved items: {items.length}</p>;
}
