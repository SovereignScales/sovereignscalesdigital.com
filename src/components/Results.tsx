import Image from "next/image";
import { Reveal } from "./Reveal";

const stats = [
  { value: "12 → 34", label: "monthly leads, first 90 days" },
  { value: "2.4×", label: "return on ad spend" },
  { value: "3.1s → 1.2s", label: "homepage load time" },
];

export function Results() {
  return (
    <section id="results" className="bg-paper py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://picsum.photos/seed/sovereign-scales-momentum/1000/750"
              alt="Abstract long-exposure photograph conveying momentum and growth"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
            Results
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-navy md:text-4xl">
            A rebuild for a local home services brand
          </h2>
          <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-slate">
            New site, new landing pages, and a restructured ad account.
            Figures below are an illustrative example of the kind of
            shift we aim for in the first quarter.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-medium text-navy md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm leading-snug text-slate">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
