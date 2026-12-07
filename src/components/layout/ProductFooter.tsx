import Link from "next/link";

/* Footer for the product routes (/sandglass, its policies, /support). The
   portfolio Footer carries the employer marquee and tagline; these pages are
   the extension's home page and privacy URL, where nothing may read as a link
   to Google, so they get a neutral frame. No donation link: the policy pages
   must not carry one. */
const links = [
  { href: "/sandglass", label: "Sandglass" },
  { href: "/sandglass/privacy", label: "Extension privacy" },
  { href: "/sandglass/privacy-android", label: "Android privacy" },
  { href: "/#contact", label: "Contact" },
  { href: "/", label: "rtmhd.tech" },
];

export function ProductFooter() {
  return (
    <footer className="section-dark pt-16 pb-8" aria-label="Site footer">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div
          className="font-display font-black text-brand-orange mb-12"
          style={{
            fontSize: "clamp(3rem, 10vw, 7rem)",
            lineHeight: 0.88,
            letterSpacing: "-0.04em",
          }}
        >
          RTM-HD
        </div>
        <div className="border-t border-off-white/10 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="eyebrow text-off-white/50">© 2026 Rodgers T. Momanyi (RTM-HD)</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="eyebrow text-off-white/50 hover:text-off-white transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
