/* A drawing, not a screenshot: no real capture of the app exists yet. Sand
   colours are the extension's default "spectrum" palette, copied from
   NG_PALETTES.spectrum in the extension's js/store.js; the glass is drawn in
   currentColor so it follows the theme. */
const SPECTRUM = ["#E4572E", "#F2A541", "#17A398", "#5C4B8B"] as const;

const UPPER = "M45 20 C45 90 96 120 96 150 L104 150 C104 120 155 90 155 20 Z";
const LOWER = "M96 150 C96 180 45 210 45 280 L155 280 C155 210 104 180 104 150 Z";

export function HourglassIllustration({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 200 300"
        role="img"
        aria-label="Illustration of the Sandglass hourglass in its default Spectrum colours, not a screenshot of the app"
        className="w-full h-auto text-[var(--fg)]"
      >
        <defs>
          <clipPath id="sg-illus-upper">
            <path d={UPPER} />
          </clipPath>
          <clipPath id="sg-illus-lower">
            <path d={LOWER} />
          </clipPath>
        </defs>

        <path d={UPPER} fill="currentColor" fillOpacity="0.06" />
        <path d={LOWER} fill="currentColor" fillOpacity="0.06" />

        {/* Upper bed: three bands left, a shallow crater over the neck */}
        <g clipPath="url(#sg-illus-upper)">
          <path d="M40 80 Q100 104 160 80 L160 102 L40 102 Z" fill={SPECTRUM[0]} />
          <rect x="40" y="101" width="120" height="22" fill={SPECTRUM[1]} />
          <rect x="40" y="122" width="120" height="30" fill={SPECTRUM[2]} />
        </g>

        {/* Falling stream */}
        <rect x="99" y="150" width="2" height="88" fill={SPECTRUM[2]} />

        {/* Lower pile: the band that drained first sits at the bottom */}
        <g clipPath="url(#sg-illus-lower)">
          <path d="M40 280 L70 258 L130 258 L160 280 Z" fill={SPECTRUM[3]} />
          <path d="M70 258.5 L100 236 L130 258.5 Z" fill={SPECTRUM[2]} />
        </g>

        <path
          d="M45 20 C45 90 96 120 96 150 C96 180 45 210 45 280 M155 20 C155 90 104 120 104 150 C104 180 155 210 155 280"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect x="30" y="10" width="140" height="10" rx="3" fill="currentColor" />
        <rect x="30" y="280" width="140" height="10" rx="3" fill="currentColor" />
      </svg>
      <figcaption className="eyebrow text-[var(--fg)] opacity-60 mt-3 text-center">
        Illustration · not a screenshot
      </figcaption>
    </figure>
  );
}
