import {
  Storefront,
  Briefcase,
  House,
  Heartbeat,
  ForkKnife,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";

const industries = [
  { icon: Storefront, label: "Retail & E-commerce" },
  { icon: Briefcase, label: "Professional Services" },
  { icon: House, label: "Real Estate" },
  { icon: Heartbeat, label: "Healthcare & Wellness" },
  { icon: ForkKnife, label: "Hospitality" },
  { icon: Wrench, label: "Home Services" },
];

export function IndustryStrip() {
  return (
    <section className="border-b border-navy/10 bg-paper py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="mb-5 text-sm text-slate">Industries we work with</p>
        <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {industries.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex shrink-0 items-center gap-2.5 rounded-full border border-navy/12 bg-cream px-4 py-2.5"
            >
              <Icon size={18} weight="light" className="text-gold" />
              <span className="whitespace-nowrap text-sm text-ink">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
