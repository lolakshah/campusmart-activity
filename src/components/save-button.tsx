"use client";
import { useSavedItems } from "@/components/saved-items-provider";
import type { Listing } from "@/lib/data";

export function SaveButton({ listing }: { listing: Listing }) {
  const { items, toggle } = useSavedItems();
  const saved = items.some((i) => i.id === listing.id);

  return <button onClick={() => toggle(listing)}>{saved ? "❤️ Saved" : "🤍 Save"}</button>;
}
