import { Handshake, Warehouse, LineChart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const propositions = [
  {
    icon: <Handshake className="h-12 w-12 text-primary" />,
    title: "Guaranteed Market",
    description: "We buy 100% of your produce at a fair, pre-agreed price, eliminating the stress of finding buyers.",
  },
  {
    icon: <Warehouse className="h-12 w-12 text-primary" />,
    title: "Zero Loss",
    description: "Our advanced, reliable storage means your harvest never goes to waste due to spoilage or poor conditions.",
  },
  {
    icon: <LineChart className="h-12 w-12 text-primary" />,
    title: "Stable Prices",
    description: "Year-round supply management ensures stable, fair market prices for both farmers and buyers.",
  },
];

export default function ValueProps() {
  return (
    <section id="value-prop" className="bg-white py-20 md:py-24">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
          Our Commitment to Your Success
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {propositions.map((prop) => (
            <Card key={prop.title} className="text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-b-4 border-transparent hover:border-primary">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit">
                    {prop.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="mb-4">{prop.title}</CardTitle>
                <p className="text-muted-foreground">{prop.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
