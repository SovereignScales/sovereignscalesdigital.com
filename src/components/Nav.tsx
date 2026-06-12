import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#results", label: "Results" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="#top" className="flex items-center gap-2.5">
          <Image
            src="/brand/logo.png"
            alt="Sovereign Scales Digital"
            width={32}
            height={32}
            className="rounded-lg"
            priority
          />
          <span className="font-display text-base font-medium text-navy">
            Sovereign Scales Digital
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-slate transition-colors hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-navy-deep"
        >
          Get a Free Proposal
        </Link>
      </nav>
    </header>
  );
}
