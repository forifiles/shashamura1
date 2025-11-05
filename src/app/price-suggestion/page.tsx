import { PriceSuggestionForm } from "./price-form";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function PriceSuggestionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow bg-background">
        <div className="container mx-auto py-12 px-4 flex flex-col items-center justify-center">
          <PriceSuggestionForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
