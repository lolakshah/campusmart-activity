"use client";
import { useState } from "react";
import { SaveButton } from "@/components/save-button";
import { SavedCount } from "@/components/saved-count";
import { useDebounce } from "@/hooks/use-debounce";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { listings } from "@/lib/data";

export function ListingBrowser() {
  const [query, setQuery] = useState(""); // what you type
  const debouncedQuery = useDebounce(query); // 300 ms later
  const [category, setCategory] = useLocalStorage("campusmart:category", "All");

  // Calculated from state, so it does not need its own state
  const filtered = listings.filter(
    (l) =>
      l.title.toLowerCase().includes(debouncedQuery.toLowerCase()) &&
      (category === "All" || l.category === category),
  );

  return (
    <div className="space-y-3">
      <input aria-label="Search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />{" "}
      <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>All</option>
        <option>Books</option>
        <option>Electronics</option>
        <option>Furniture</option>
      </select>
      {query !== debouncedQuery && <p>Searching…</p>}
      <SavedCount />
      {filtered.map((listing) => (
        <p key={listing.id}>
          {listing.title} (Rs {listing.price}) <SaveButton listing={listing} />
        </p>
      ))}
    </div>
  );
}
