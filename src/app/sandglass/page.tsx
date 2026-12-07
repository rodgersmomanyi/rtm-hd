import type { Metadata } from "next";
import Link from "next/link";
import { ProductFooter } from "@/components/layout/ProductFooter";
import { routeMetadata } from "@/lib/seo";
import { HourglassIllustration } from "@/components/ui/HourglassIllustration";

/* ── Release facts — read from the shipped APK, keep in sync with public/sandglass/ ── */
const APK = {
  version: "1.0.2",
  file: "sandglass-1.0.2.apk",
  href: "/sandglass/sandglass-1.0.2.apk",
  sizeLabel: "2.7 MB",
  sizeBytes: "2,805,852 bytes",
  sha256:
    "c188db2eb602ec54401b541956dd2190a29fa2083d122807ebdc129e72d0cac0",
  minAndroid: "Android 8.0 or newer",
  signer: "CN=Rodgers Momanyi, OU=IT, O=RTM-HD",
  // apksigner verify --print-certs: "certificate SHA-256 digest"
  certSha256:
    "ed41b0fe1fdc63be294f7e181b1bbe4b2c04a1fb9a29d441dd90917d3d7189d4",
};

export const metadata: Metadata = routeMetadata({
  path: "/sandglass",
  title: "Sandglass",
  description:
    "Sandglass is a calendar-driven hourglass — a Chrome extension and a native Android app that pour the time until your next event through live falling sand.",
  shareTitle: "Sandglass — a calendar-driven hourglass",
  shareDescription:
    "A Chrome extension and a native Android app that pour the time until your next event through live falling sand. Download the Android APK.",
  keywords: [
    "Sandglass",
    "calendar hourglass",
    "calendar countdown",
    "Chrome extension",
    "Android app",
    "Pomodoro timer",
    "RTM-HD",
  ],
  image: "segment-file",
});

const features: {
  tag: string;
  title: string;
  body: string;
}[] = [
  {
    tag: "App + Extension",
    title: "Live hourglass physics",
    body:
      "Simulated sand, not a progress bar. Grains pile, slide and settle in real time as your remaining minutes drain through the neck.",
  },
  {
    tag: "App + Extension",
    title: "Four countdown modes",
    body:
      "Next, Timer, Pomodoro and Workday — the glass drains toward your next event, a preset timer, a focus cycle, or the end of your working day.",
  },
  {
    tag: "Android",
    title: "Your device calendars",
    body:
      "Reads the calendars already on your phone via Android's CalendarContract — Google, Outlook, whatever syncs to the device.",
  },
  {
    tag: "App + Extension",
    title: "ICS feeds",
    body:
      "Subscribe to any .ics calendar URL — public holiday feeds, team schedules, sports fixtures — and count down to those too.",
  },
  {
    tag: "Android",
    title: "Home-screen widget",
    body:
      "A glanceable widget keeps the hourglass and your next event on the home screen, without opening the app.",
  },
  {
    tag: "Extension",
    title: "Daily background",
    body:
      "The Chrome extension's full-page dashboard (toolbar icon → Dashboard, or Alt+Shift+G) sits on Bing's photo of the day, with a side panel and a toolbar countdown badge beside it.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Sandglass",
  operatingSystem: "Android 8.0+",
  applicationCategory: "UtilitiesApplication",
  softwareVersion: APK.version,
  downloadUrl: `https://rtmhd.tech${APK.href}`,
  author: { "@type": "Person", name: "Rodgers T. Momanyi", url: "https://rtmhd.tech" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function SandglassPage() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-[var(--bg)] pt-28 pb-0 relative overflow-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Background grid — same treatment as the hero */}
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Ambient orbs */}
        <div className="orb w-[480px] h-[480px] bg-brand-orange -top-24 -right-28 opacity-15 dark:opacity-20" />
        <div className="orb w-[380px] h-[380px] bg-brand-blue bottom-1/4 -left-24 opacity-10 dark:opacity-15" />

        <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-10">
          {/* ── Header ── */}
          <div className="mb-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow text-brand-orange block mb-4">
                Side Project · Android + Chrome
              </span>
              <h1
                className="font-display font-black text-[var(--fg)]"
                style={{
                  fontSize: "clamp(2.5rem, 8vw, 6rem)",
                  letterSpacing: "-0.04em",
                  lineHeight: 0.95,
                }}
              >
                Your calendar,
                <br />
                <span className="text-brand-orange">as falling sand.</span>
              </h1>
            </div>
            <HourglassIllustration className="w-32 md:w-44 shrink-0" />
          </div>

          <p
            className="text-[var(--fg)] opacity-70 max-w-2xl mb-12"
            style={{ fontSize: "1.05rem", lineHeight: 1.7 }}
          >
            Sandglass is a calendar-driven hourglass — a Chrome extension and a native
            Android app. It looks at what&apos;s next on your schedule and pours the
            remaining time through a live hourglass, grain by grain, so you can see a
            meeting approaching instead of reading it off a clock.
          </p>

          {/* ── Calls to action ── */}
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <a
              href={APK.href}
              download
              data-cursor-arrow
              className="inline-flex items-center gap-2 bg-brand-orange text-on-brand font-display font-bold px-7 py-3.5 rounded-full hover:bg-brand-orange/90 transition-colors duration-200"
              style={{ fontSize: "clamp(0.85rem, 1.5vw, 1rem)" }}
            >
              Download the Android APK
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
            </a>

            <span
              className="inline-flex items-center gap-2 glass rounded-full text-[var(--fg)] font-display font-bold px-7 py-3.5 opacity-70 select-none"
              style={{ fontSize: "clamp(0.85rem, 1.5vw, 1rem)" }}
            >
              Chrome extension — coming to the Web Store
            </span>
          </div>

          <p className="eyebrow text-[var(--fg)] opacity-70 mb-3">
            v{APK.version} · {APK.sizeLabel} · {APK.minAndroid}
          </p>

          {/* ── Install ── */}
          <div className="max-w-2xl mb-6 mt-6">
            <h2 className="eyebrow text-brand-orange mb-3">Install on Android</h2>
            <ol
              className="list-decimal pl-5 space-y-1.5 text-[var(--fg)] opacity-80"
              style={{ fontSize: "0.9rem", lineHeight: 1.6 }}
            >
              <li>Open this page on your Android phone and tap Download.</li>
              <li>
                Open the downloaded file. When Android asks, allow your browser to install
                unknown apps.
              </li>
              <li>Tap Install. Play Protect may offer to scan the app first.</li>
            </ol>
            <p
              className="text-[var(--fg)] opacity-70 mt-3"
              style={{ fontSize: "0.85rem", lineHeight: 1.6 }}
            >
              Android warns you about any app installed from outside Google Play; that is
              expected here. The APK is signed with my developer certificate, and you can
              check it against the fingerprint under &ldquo;Verify your download&rdquo; below.
            </p>
            <p
              className="text-[var(--fg)] opacity-70 mt-3"
              style={{ fontSize: "0.85rem", lineHeight: 1.6 }}
            >
              <strong>On an iPhone or iPad?</strong> There is no iOS version, and an APK
              cannot be installed on iOS.{" "}
              <strong>On a computer?</strong>{" "}The APK is for Android phones and tablets: open
              rtmhd.tech/sandglass on your Android device to install it there. The desktop
              version is the Chrome extension, which isn&apos;t published yet.
            </p>
            <p
              className="text-[var(--fg)] opacity-70 mt-3"
              style={{ fontSize: "0.85rem", lineHeight: 1.6 }}
            >
              <strong>Updates.</strong> The app does not update itself. New versions are
              published here as a new APK; install it over the old one, which Android allows
              only when the new file carries the same signing certificate. If Sandglass is
              ever listed on Google Play, this page will say how to move to it.
            </p>
          </div>
          <p
            className="text-[var(--fg)] opacity-70 max-w-2xl mb-2"
            style={{ fontSize: "0.85rem", lineHeight: 1.6 }}
          >
            Sandglass is free, with no ads and no tracking. If it earns a place in your
            day, you can{" "}
            <Link href="/support" className="underline underline-offset-4">
              support the developer
            </Link>
            .
          </p>
          <p
            className="text-[var(--fg)] opacity-70 max-w-2xl mb-16"
            style={{ fontSize: "0.85rem", lineHeight: 1.6 }}
          >
            The extension isn&apos;t on the Chrome Web Store yet, so there&apos;s no store
            link to give you — it&apos;s next in line.
          </p>

          {/* ── Features ── */}
          <div className="mb-16">
            <h2 className="eyebrow text-brand-orange block mb-6">
              What it does
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="border border-[var(--border)] rounded-2xl p-7 hover:border-brand-orange transition-colors duration-300"
                >
                  <span
                    className="inline-block px-3 py-1 rounded-full border border-brand-orange/40 text-brand-orange mb-4"
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {f.tag}
                  </span>
                  <h3
                    className="font-display font-bold text-[var(--fg)] mb-2"
                    style={{ fontSize: "1.1rem", letterSpacing: "-0.02em" }}
                  >
                    {f.title}
                  </h3>
                  <p
                    className="text-[var(--fg)] opacity-60"
                    style={{ fontSize: "0.9rem", lineHeight: 1.6 }}
                  >
                    {f.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Verify the download ── */}
          <div className="glass rounded-2xl p-7 md:p-8 mb-12">
            <h2 className="eyebrow text-brand-orange block mb-4">
              Verify your download
            </h2>
            <dl
              className="grid grid-cols-1 md:grid-cols-[max-content_1fr] gap-x-8 gap-y-2 font-mono text-[var(--fg)]"
              style={{ fontSize: "0.8rem", lineHeight: 1.7 }}
            >
              <dt className="opacity-70">File</dt>
              <dd className="break-all">{APK.file}</dd>
              <dt className="opacity-70">Version</dt>
              <dd>{APK.version}</dd>
              <dt className="opacity-70">Size</dt>
              <dd>
                {APK.sizeBytes} ({APK.sizeLabel})
              </dd>
              <dt className="opacity-70">SHA-256</dt>
              <dd className="break-all">{APK.sha256}</dd>
              <dt className="opacity-70">Signed by</dt>
              <dd className="break-all">{APK.signer}</dd>
              <dt className="opacity-70">Signing certificate SHA-256</dt>
              <dd className="break-all">{APK.certSha256}</dd>
            </dl>
            <p
              className="text-[var(--fg)] opacity-70 mt-4"
              style={{ fontSize: "0.8rem", lineHeight: 1.6 }}
            >
              Check it yourself: <code className="font-mono">certutil -hashfile {APK.file} SHA256</code> on
              Windows, or <code className="font-mono">sha256sum {APK.file}</code> on Linux/macOS. The digest
              must match the one above.
            </p>
            <p
              className="text-[var(--fg)] opacity-70 mt-2"
              style={{ fontSize: "0.8rem", lineHeight: 1.6 }}
            >
              A signer name can be copied into any certificate; the fingerprint cannot. With the
              Android SDK build-tools installed, run{" "}
              <code className="font-mono break-all">apksigner verify --print-certs {APK.file}</code>{" "}
              and compare its &ldquo;certificate SHA-256 digest&rdquo; line with the fingerprint above.
              Both values are served from this site, so they show the file arrived as published
              here; they cannot vouch for the site itself.
            </p>
          </div>

          {/* ── Privacy ── */}
          <div className="max-w-2xl mb-12">
            <h2 className="eyebrow text-brand-orange block mb-4">Privacy</h2>
            <p
              className="text-[var(--fg)] opacity-70 mb-3"
              style={{ fontSize: "0.9rem", lineHeight: 1.6 }}
            >
              The Chrome extension asks for read-only access to your Google Calendar so it can
              show your upcoming events and count down to the next one. It cannot change
              anything on your calendar. Your browser fetches the events directly from Google
              and keeps them in the browser; nothing is sent to me, and there is no Sandglass
              server.
            </p>
            <p
              className="text-[var(--fg)] opacity-70"
              style={{ fontSize: "0.9rem", lineHeight: 1.6 }}
            >
              Full details:{" "}
              <Link href="/sandglass/privacy" className="underline underline-offset-4">
                Chrome extension privacy policy
              </Link>{" "}
              ·{" "}
              <Link href="/sandglass/privacy-android" className="underline underline-offset-4">
                Android app privacy policy
              </Link>
            </p>
          </div>

          <p
            className="text-[var(--fg)] opacity-70 max-w-2xl mb-24"
            style={{ fontSize: "0.85rem", lineHeight: 1.6 }}
          >
            <strong>
              Sandglass is an independent project. It is not affiliated with, endorsed by,
              or sponsored by Google LLC or Microsoft Corporation.
            </strong>{" "}
            Google, Google Calendar and Chrome are trademarks of Google LLC; Bing is a
            trademark of Microsoft Corporation.
          </p>
        </div>
      </main>
      <ProductFooter />
    </>
  );
}
