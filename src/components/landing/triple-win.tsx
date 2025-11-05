import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function TripleWin() {
  return (
    <section id="about-summary" className="py-20 md:py-24 bg-background">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary font-headline">
          The Triple Win
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Our mission creates a positive feedback loop: <strong className="text-foreground">Farmers Win</strong> with security, <strong className="text-foreground">Buyers Win</strong> with consistent quality, and <strong className="text-foreground">Communities Win</strong> through empowered rural economies.
        </p>
        <Button size="lg" asChild className="mt-8">
          <Link href="#">Learn More About Our Impact</Link>
        </Button>
      </div>
    </section>
  );
}
