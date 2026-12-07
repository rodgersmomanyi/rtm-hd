import type { Metadata } from "next";
import Link from "next/link";
import { ProductFooter } from "@/components/layout/ProductFooter";
import { PolicyDocument, loadPolicy } from "@/components/ui/PolicyDocument";
import { routeMetadata, sandglassShareImage } from "@/lib/seo";

const FILE = "sandglass-extension-privacy.md";

export const metadata: Metadata = routeMetadata({
  path: "/sandglass/privacy",
  title: "Sandglass privacy policy — Chrome extension",
  description:
    "What the Sandglass Chrome extension reads, where it keeps it, and the complete list of requests it makes. Read-only Google Calendar access; no back end, no analytics.",
  keywords: ["Sandglass", "privacy policy", "Chrome extension", "calendar.readonly", "RTM-HD"],
  image: sandglassShareImage,
});

export default function SandglassExtensionPrivacyPage() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-[var(--bg)] pt-28 pb-24">
        <article className="mx-auto max-w-[900px] px-6 md:px-10">
          <nav aria-label="Sandglass policies" className="eyebrow flex flex-wrap gap-x-6 gap-y-2 mb-10">
            <Link href="/sandglass" className="text-[var(--fg)] opacity-60 hover:opacity-100 hover:text-brand-orange transition-all">
              ← Sandglass
            </Link>
            <Link href="/sandglass/privacy-android" className="text-[var(--fg)] opacity-60 hover:opacity-100 hover:text-brand-orange transition-all">
              Android app privacy policy
            </Link>
          </nav>

          <PolicyDocument source={loadPolicy(FILE)} file={FILE} />

          <p className="mt-12 text-[var(--fg)] opacity-70" style={{ fontSize: "0.9rem", lineHeight: 1.6 }}>
            This policy covers the Chrome extension. The Android app has{" "}
            <Link href="/sandglass/privacy-android" className="underline underline-offset-4">
              its own privacy policy
            </Link>
            . Back to{" "}
            <Link href="/sandglass" className="underline underline-offset-4">
              Sandglass
            </Link>
            .
          </p>
        </article>
      </main>
      <ProductFooter />
    </>
  );
}
