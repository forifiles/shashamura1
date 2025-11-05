import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, BarChart, Package, Warehouse, Handshake, TrendingUp, BookOpen, Shield, Sprout, CircleDollarSign, Smile, Clock, Banknote, PackageCheck, Tractor } from "lucide-react";
import Link from "next/link";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { PartnershipDialog } from "@/components/partnership-dialog";

const challenges = [
  { text: "Price Volatility", icon: <BarChart className="h-6 w-6 text-destructive" /> },
  { text: "Unaffordable or unavailable inputs", icon: <Package className="h-6 w-6 text-destructive" /> },
  { text: "Post-harvest spoilage due to lack of storage", icon: <Warehouse className="h-6 w-6 text-destructive" /> },
  { text: "Difficulty finding reliable buyers", icon: <Handshake className="h-6 w-6 text-destructive" /> },
];

const solutions = [
    { title: "Input Delivery", description: "Get seeds and fertilizer at your farm gate before planting.", icon: <Tractor className="h-8 w-8 text-primary" /> },
    { title: "Warehouse Access", description: "Store your produce safely until market conditions improve.", icon: <Warehouse className="h-8 w-8 text-primary" /> },
    { title: "Harvest Offtake", description: "We buy from you directly with fair pricing.", icon: <PackageCheck className="h-8 w-8 text-primary" /> },
];

const benefits = [
    { title: "Predictable Income", description: "Less stress during harvest and more time to focus on farming.", icon: <Banknote className="h-8 w-8 text-primary" /> },
    { title: "Financial Security", description: "Predictable income and protection from market crashes.", icon: <Shield className="h-8 w-8 text-primary" /> },
    { title: "Reduced Risk & Waste", description: "No more spoilage or rejected produce.", icon: <Sprout className="h-8 w-8 text-primary" /> },
    { title: "Focus on Farming", description: "Concentrate on what you do best—growing quality crops—while we handle the market.", icon: <Smile className="h-8 w-8 text-primary" /> },
    { title: "Empowerment", description: "Grow your business with confidence.", icon: <TrendingUp className="h-8 w-8 text-primary" /> },
];


export default function FarmersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="bg-primary/10 py-20 md:py-28 text-center">
            <div className="container mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter max-w-4xl mx-auto font-headline text-primary">
                    Your Growth Is Our Business
                </h1>
                <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                    We provide the resources and support you need to thrive, transforming challenges into opportunities for success.
                </p>
            </div>
        </section>

        <section id="challenges" className="py-20 md:py-24 bg-white">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
              Challenges Faced by Farmers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {challenges.map((item, index) => (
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

        <section id="solutions" className="py-20 md:py-24 bg-background">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline text-primary">
                    Our Solutions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {solutions.map((solution) => (
                        <Card key={solution.title} className="text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-b-4 border-transparent hover:border-primary">
                            <CardHeader>
                                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit">
                                    {solution.icon}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="mb-4">{solution.title}</CardTitle>
                                <p className="text-muted-foreground">{solution.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        <section id="benefits" className="py-20 md:py-24 bg-white">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
              Benefits of Partnering with Us
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-start gap-4">
                  <div className="bg-primary/10 rounded-full p-3 flex-shrink-0 mt-1">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24 bg-accent/50 text-center">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-primary font-headline">Ready to Secure Your Future?</h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Join a network of successful farmers who are building a more prosperous future for themselves and their communities.
                </p>
                <PartnershipDialog 
                  partnerType="farmer"
                  trigger={<Button size="lg" className="mt-8">Partner with Us</Button>}
                />
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
