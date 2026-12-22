import { ListingBrowser } from "@/components/listing-browser";
import { NewsletterForm } from "@/components/newsletter-form";

export default function HomePage() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold">CampusMart</h1>
      <ListingBrowser />
      <footer className="border-t pt-4">
        <NewsletterForm />
      </footer>
    </main>
  );
}
