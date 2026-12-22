import Link from "next/link";
import { SavedItemsProvider } from "@/components/saved-items-provider";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="mx-auto max-w-2xl space-y-4 p-6">
        <nav className="space-x-4 underline">
          <Link href="/">Home</Link>
          <Link href="/saved">Saved</Link>
        </nav>
        {/* Provider wraps every page, so all pages share saved items */}
        <SavedItemsProvider>{children}</SavedItemsProvider>
      </body>
    </html>
  );
}
