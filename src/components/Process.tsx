import { Reveal } from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Discover your numbers",
    body: "We start with your current site, ad accounts, and customer data to find out what is actually driving (or blocking) revenue.",
  },
  {
    number: "02",
    title: "Design and build",
    body: "A new site or landing page goes up around your offer, written and structured to move visitors toward a call or a purchase.",
  },
  {
    number: "03",
    title: "Launch the campaigns",
    body: "Google and Meta campaigns go live, pointed at the new pages, with tracking in place from day one.",
  },
  {
    number: "04",
    title: "Optimize and scale",
    body: "Each month we cut what is not working and put more budget behind what is, so growth compounds instead of plateauing.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-medium leading-tight text-navy md:text-4xl">
            How an engagement runs
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-navy/10">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.05}>
              <div className="flex gap-6 py-8 first:pt-0">
                <span className="font-display text-3xl font-medium text-gold md:text-4xl">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium text-navy md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-slate md:text-base">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
