import { Reveal } from "./Reveal";

const quotes = [
  {
    quote:
      "Our old site barely got visited. Within two months of the relaunch, the contact form was the busiest part of our business.",
    name: "Marisol Ibarra",
    role: "Owner, Ibarra Tax & Bookkeeping",
  },
  {
    quote:
      "They rebuilt our ad account from scratch and actually explained why. First time a vendor made our numbers make sense.",
    name: "Devon Pruitt",
    role: "Founder, Pruitt Outdoor Living",
  },
];

export function Testimonials() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-medium leading-tight text-navy md:text-4xl">
            What clients say
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {quotes.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.05}>
              <figure className="h-full rounded-2xl border border-navy/10 bg-paper p-8">
                <blockquote className="font-display text-xl leading-snug text-navy md:text-2xl">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm text-slate">
                  {item.name} - {item.role}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
