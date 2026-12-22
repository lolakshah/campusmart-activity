export type Listing = { id: string; title: string; price: number; category: string };

export const listings: Listing[] = [
  { id: "1", title: "Casio Calculator", price: 4500, category: "Electronics" },
  { id: "2", title: "Algorithms Book", price: 3500, category: "Books" },
  { id: "3", title: "Wireless Mouse", price: 1800, category: "Electronics" },
  { id: "4", title: "Discrete Maths Book", price: 2200, category: "Books" },
  { id: "5", title: "Study Table", price: 6000, category: "Furniture" },
];
