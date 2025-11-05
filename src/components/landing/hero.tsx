import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <section id="hero" className="bg-background py-20 md:py-28">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter max-w-4xl mx-auto font-headline">
          From Harvest to Market, Maximizing Your Yield & Value.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          We partner with farmers to eliminate post-harvest loss, guarantee fair offtake, and stabilize market prices for a more prosperous agricultural community.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/signup">Become a Partner Farmer</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/signup">Become a Buyer</Link>
          </Button>
        </div>
        <div className="mt-12 rounded-lg overflow-hidden shadow-xl aspect-video max-w-6xl mx-auto">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              width={1200}
              height={400}
              className="w-full h-full object-cover"
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
}
