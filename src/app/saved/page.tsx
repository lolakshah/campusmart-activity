"use client";
import { SaveButton } from "@/components/save-button";
import { useSavedItems } from "@/components/saved-items-provider";

export default function SavedPage() {
  const { items } = useSavedItems();

  return (
    <main className="space-y-3">
      <h1 className="text-2xl font-bold">Saved items</h1>
      {items.length === 0 && <p>Nothing saved yet</p>}
      {items.map((item) => (
        <p key={item.id}>
          {item.title} (Rs {item.price}) <SaveButton listing={item} />
        </p>
      ))}
    </main>
  );
}
