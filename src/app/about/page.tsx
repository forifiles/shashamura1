import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Eye, Goal, HeartHandshake } from "lucide-react";
import Link from "next/link";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PartnershipDialog } from "@/components/partnership-dialog";

const teamMembers = PlaceHolderImages.filter(p => [
    'team-member-toro', 'team-member-nanfa', 'team-member-fori'
].includes(p.id));

const teamRoles: { [id: string]: string } = {
    'team-member-toro': 'Founder',
    'team-member-nanfa': 'Lead Agronomist',
    'team-member-fori': 'Head of Operations'
};


const tripleWin = [
    { title: "Farmers Win", description: "Access to affordable inputs, safe storage, and secure markets.", icon: <CheckCircle className="h-6 w-6 text-primary" /> },
    { title: "Buyers Win", description: "Access to consistent, quality produce.", icon: <CheckCircle className="h-6 w-6 text-primary" /> },
    { title: "Communities Win", description: "Reduced waste, better food prices, and empowered rural economies.", icon: <CheckCircle className="h-6 w-6 text-primary" /> },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <section className="bg-primary/10 py-20 md:py-28 text-center">
            <div className="container mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter max-w-4xl mx-auto font-headline text-primary">
                    Building Bridges in Agriculture
                </h1>
                <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
                    We started Shashamura to solve a critical challenge — farmers grow food but struggle to sell it, while buyers struggle to find reliable supply. Our goal is to create a bridge that benefits both.
                </p>
            </div>
        </section>

        <section id="mission-vision" className="py-20 md:py-24 bg-white">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="text-center md:text-left">
                    <Goal className="h-12 w-12 text-primary mb-4 mx-auto md:mx-0"/>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Our Mission</h2>
                    <p className="text-xl text-muted-foreground">To strengthen rural agriculture through better trade, tools, and trust.</p>
                </div>
                 <div className="text-center md:text-left">
                    <Eye className="h-12 w-12 text-primary mb-4 mx-auto md:mx-0"/>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Our Vision</h2>
                    <p className="text-xl text-muted-foreground">To be West Africa’s most trusted agribusiness partner.</p>
                </div>
            </div>
          </div>
        </section>

        <section id="triple-win" className="py-20 md:py-24 bg-background">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline text-primary">
                    The Triple Win
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {tripleWin.map((item) => (
                        <Card key={item.title} className="text-center p-6">
                            <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                            <p className="text-muted-foreground">{item.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
        
        <section id="team" className="py-20 md:py-24 bg-white">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
                    Meet the Team
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamMembers.map((member) => (
                        <Card key={member.id} className="text-center overflow-hidden">
                            <div className="aspect-square bg-muted">
                                <Image 
                                    src={member.imageUrl}
                                    alt={member.description}
                                    data-ai-hint={member.imageHint}
                                    width={400}
                                    height={400}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <CardContent className="p-6">
                                <h3 className="text-xl font-bold">{member.description}</h3>
                                <p className="text-primary font-medium">{teamRoles[member.id] || 'Team Member'}</p>
                                <p className="text-muted-foreground mt-2 text-sm">A brief bio about the team member, their passion, and their role in the company.</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        <section className="py-20 md:py-24 bg-accent/50 text-center">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-primary font-headline">Join Our Mission</h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Become a part of a movement that empowers farmers, delivers quality to buyers, and builds stronger communities.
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
