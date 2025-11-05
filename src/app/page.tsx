import Hero from "@/components/landing/hero";
import Testimonial from "@/components/landing/testimonial";
import TripleWin from "@/components/landing/triple-win";
import ValueProps from "@/components/landing/value-props";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ValueProps />
        <Testimonial />
        <TripleWin />
      </main>
      <Footer />
    </div>
  );
}
