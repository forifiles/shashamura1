export default function Testimonial() {
  return (
    <section id="testimonial" className="bg-primary text-primary-foreground py-20 md:py-24">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 font-headline">What Our Partners Say</h2>
        <blockquote className="text-xl md:text-2xl lg:text-3xl font-light italic max-w-4xl mx-auto relative px-8">
          <span className="absolute top-0 left-0 text-7xl opacity-20 transform -translate-x-4 -translate-y-4">“</span>
          Working with Shashamura changed everything. I used to lose 30% of my harvest, but now, I have a predictable income and can finally plan for my children's future.
          <span className="absolute bottom-0 right-0 text-7xl opacity-20 transform translate-x-4 translate-y-8">”</span>
        </blockquote>
        <footer className="mt-8 text-lg font-semibold">
          — Aisha N., Partner Farmer
        </footer>
      </div>
    </section>
  );
}
