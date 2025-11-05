import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PartnershipDialog } from "../partnership-dialog";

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
          <PartnershipDialog 
            partnerType="farmer"
            trigger={<Button size="lg">Become a Partner Farmer</Button>}
          />
          <PartnershipDialog 
            partnerType="buyer"
            trigger={<Button size="lg" variant="outline">Become a Buyer</Button>}
          />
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
