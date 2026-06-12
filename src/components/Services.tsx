import Image from "next/image";
import {
  MegaphoneSimple,
  PaintBrushHousehold,
  ChartLineUp,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";

export function Services() {
  return (
    <section id="services" className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
            What we do
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-medium leading-tight text-navy md:text-4xl">
            Two disciplines, one growth engine.
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
          <Reveal className="md:col-span-2 md:row-span-1">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl">
              <Image
                src="https://picsum.photos/seed/sovereign-scales-design/1000/700"
                alt="Workspace photograph accompanying the Web Design & Development service"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 60vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl font-medium text-cream md:text-2xl">
                  Web Design & Development
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/75">
                  Fast, modern sites built on a clear structure so visitors
                  find what they came for and take action.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="md:row-span-1">
            <div className="flex h-full min-h-[280px] flex-col justify-between rounded-2xl border border-navy/10 bg-cream p-6">
              <MegaphoneSimple size={28} weight="light" className="text-gold" />
              <div>
                <h3 className="font-display text-xl font-medium text-navy">
                  Paid Ad Management
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Google and Meta campaigns set up, tested, and tuned to
                  bring in qualified leads.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:row-span-1">
            <div className="flex h-full min-h-[240px] flex-col justify-between rounded-2xl border border-navy/10 bg-cream p-6">
              <PaintBrushHousehold size={28} weight="light" className="text-gold" />
              <div>
                <h3 className="font-display text-xl font-medium text-navy">
                  Brand & Conversion Design
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Landing pages and messaging shaped around how your
                  customers actually decide.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-2 md:row-span-1">
            <div className="flex h-full min-h-[240px] flex-col justify-between rounded-2xl bg-navy p-6">
              <ChartLineUp size={28} weight="light" className="text-gold-light" />
              <div>
                <h3 className="font-display text-xl font-medium text-cream">
                  Performance Reporting
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/70">
                  A monthly read on traffic, leads, and ad spend, in plain
                  language, so you always know what is working.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
