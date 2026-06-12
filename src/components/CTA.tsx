import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section id="contact" className="bg-navy-deep py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-medium leading-tight text-cream md:text-4xl">
            Tell us about your business, get a proposal back in two days.
          </h2>
          <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-cream/70">
            No long sales process. We will look at your current site and
            ads, then send a written plan with scope and pricing.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm text-cream/80">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                className="rounded-lg border border-cream/15 bg-cream px-4 py-3 text-ink placeholder:text-slate focus:outline-2 focus:outline-gold-light"
                placeholder="Your name"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm text-cream/80">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="rounded-lg border border-cream/15 bg-cream px-4 py-3 text-ink placeholder:text-slate focus:outline-2 focus:outline-gold-light"
                placeholder="you@business.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm text-cream/80">
                What are you looking to grow?
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="rounded-lg border border-cream/15 bg-cream px-4 py-3 text-ink placeholder:text-slate focus:outline-2 focus:outline-gold-light"
                placeholder="A few sentences about your business and goals"
              />
            </div>

            <button
              type="submit"
              className="mt-1 inline-flex items-center justify-center rounded-full bg-gold-light px-6 py-3 text-sm font-medium text-navy-deep transition-colors hover:bg-gold"
            >
              Get a Free Proposal
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
