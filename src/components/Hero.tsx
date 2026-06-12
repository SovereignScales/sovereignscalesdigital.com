import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-deep pt-20 pb-16 lg:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,169,74,0.16),_transparent_60%)]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8">
        <div className="relative z-10">
          <h1 className="font-display text-4xl font-medium leading-[1.1] text-cream md:text-5xl lg:text-6xl">
            Websites and ad campaigns built to scale revenue.
          </h1>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-cream/70 md:text-lg">
            We design fast, conversion-ready sites and run the Google
            and Meta campaigns that fill them with customers.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold-light px-6 py-3 text-sm font-medium text-navy-deep transition-colors hover:bg-gold"
            >
              Get a Free Proposal
              <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-gold/25 lg:aspect-[4/5]">
            <Image
              src="https://picsum.photos/seed/sovereign-scales-skyline/900/1125"
              alt="Editorial photograph used as the hero visual"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
