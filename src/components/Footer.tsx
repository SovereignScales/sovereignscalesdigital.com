import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#results", label: "Results" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-navy-deep py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-center gap-2.5">
          <Image
            src="/brand/logo.png"
            alt="Sovereign Scales Digital"
            width={28}
            height={28}
            className="rounded-lg"
          />
          <span className="font-display text-sm font-medium text-cream">
            Sovereign Scales Digital
          </span>
        </div>

        <div className="flex flex-wrap gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-cream/60 transition-colors hover:text-cream"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="text-sm text-cream/60">
          <a href="mailto:hello@sovereignscalesdigital.com" className="hover:text-cream">
            hello@sovereignscalesdigital.com
          </a>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-7xl px-6 text-xs text-cream/40 lg:px-8">
        © {new Date().getFullYear()} Sovereign Scales Digital. All rights reserved.
      </p>
    </footer>
  );
}
