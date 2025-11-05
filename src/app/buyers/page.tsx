import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Package, Search, ShieldCheck, ThumbsUp, Tractor, TrendingDown } from "lucide-react";
import Link from "next/link";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PartnershipDialog } from "@/components/partnership-dialog";

const problems = [
  { text: "Inconsistent supply", icon: <TrendingDown className="h-6 w-6 text-destructive" /> },
  { text: "Poor handling and quality", icon: <ThumbsUp className="h-6 w-6 text-destructive" /> },
  { text: "Seasonal price spikes", icon: <TrendingDown className="h-6 w-6 text-destructive" /> },
  { text: "Seasonal scarcity", icon: <Search className="h-6 w-6 text-destructive" /> },
];

const offerings = [
    { title: "Year-Round Availability", description: "Our strategic storage allows us to sell key produce even in the off-season.", icon: <CheckCircle className="h-8 w-8 text-primary" /> },
    { title: "Quality Assured", description: "Clean, dry, and graded produce from our warehouses.", icon: <ShieldCheck className="h-8 w-8 text-primary" /> },
    { title: "Stable Pricing", description: "Stable pricing through pre-harvest agreements.", icon: <Package className="h-8 w-8 text-primary" /> },
    { title: "Reliable Logistics", description: "We deliver your produce on time, every time.", icon: <Tractor className="h-8 w-8 text-primary" /> },
];

const products = PlaceHolderImages.filter(p => [
    'maize', 'soybeans', 'sesame-seeds', 'rice', 'sorghum', 
    'millet', 'hibiscus', 'peppers', 'tomatoes', 'packaged-spices'
].includes(p.id));


export default function BuyersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="bg-primary/10 py-20 md:py-28 text-center">
            <div className="container mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter max-w-4xl mx-auto font-headline text-primary">
                    Consistent, Quality Supply Year-Round
                </h1>
                <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                    We solve supply chain challenges by providing reliable, high-quality agricultural products whenever you need them.
                </p>
            </div>
        </section>

        <section id="problems" className="py-20 md:py-24 bg-white">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
              What We Solve for Buyers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {problems.map((item, index) => (
                <Card key={index} className="text-center bg-destructive/5 border-destructive/20">
                  <CardHeader>
                    <div className="mx-auto bg-destructive/10 rounded-full p-3 w-fit">
                        {item.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="offerings" className="py-20 md:py-24 bg-background">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline text-primary">
                    What We Offer
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {offerings.map((offering) => (
                    <div key={offering.title} className="flex items-start gap-4">
                      <div className="bg-primary/10 rounded-full p-3 flex-shrink-0 mt-1">
                        {offering.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-1">{offering.title}</h3>
                        <p className="text-muted-foreground">{offering.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
            </div>
        </section>

        <section id="products" className="py-20 md:py-24 bg-white">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
                    Our Product Portfolio
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {products.map((product) => (
                        <Card key={product.id} className="group overflow-hidden">
                            <div className="aspect-square overflow-hidden">
                                <Image 
                                    src={product.imageUrl}
                                    alt={product.description}
                                    data-ai-hint={product.imageHint}
                                    width={400}
                                    height={400}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>
                            <CardContent className="p-4">
                                <CardTitle className="text-base text-center">{product.description}</CardTitle>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        <section id="quality" className="py-20 md:py-24 bg-background">
            <div className="container mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-headline">
                            Our Commitment to Quality
                        </h2>
                        <div className="space-y-6 text-muted-foreground">
                            <p>We ensure every product meets the highest standards through a meticulous quality control process. From the moment produce arrives at our facilities, it undergoes rigorous inspection and handling.</p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                    <span><strong className="text-foreground">Sorting & Grading:</strong> Each item is carefully sorted and graded based on size, quality, and ripeness to ensure uniformity.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                    <span><strong className="text-foreground">Advanced Storage:</strong> Our state-of-the-art warehouses maintain optimal temperature and humidity, preserving freshness and extending shelf life.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                    <span><strong className="text-foreground">Hygienic Packaging:</strong> Products are packaged to protect quality and ensure they reach you in perfect condition.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="rounded-lg overflow-hidden shadow-xl aspect-square">
                         <Image
                            src="https://images.unsplash.com/photo-1580655651130-186383685c10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBzb3J0aW5nJTIwYWdyaWN1bHR1cmV8ZW58MHx8fHwxNzYzMjcwMzM4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Workers sorting produce in a clean warehouse"
                            data-ai-hint="warehouse sorting agriculture"
                            width={600}
                            height={600}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>

        <section className="py-20 md:py-24 bg-accent/50 text-center">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-primary font-headline">Ready to Secure Your Supply Chain?</h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Contact us today for a reliable supply of high-quality produce.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                    <PartnershipDialog 
                      partnerType="buyer"
                      trigger={<Button size="lg">Request a Quote</Button>}
                    />
                    <Button size="lg" variant="outline" asChild>
                        <Link href="#products">View Our Product List</Link>
                    </Button>
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
