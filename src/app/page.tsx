import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Marquee } from "@/components/ui/Marquee";
import { Projects } from "@/components/sections/Projects";
import { YouTube } from "@/components/sections/YouTube";
import { Podcasts } from "@/components/sections/Podcasts";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://rtmhd.tech/#webpage",
  "url": "https://rtmhd.tech",
  "name": "Rodgers T. Momanyi — RTM-HD | Network Engineer · Google Data Center Technician III",
  "isPartOf": { "@id": "https://rtmhd.tech/#website" },
  "about": { "@id": "https://rtmhd.tech/#person" },
  "dateModified": new Date().toISOString(),
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://rtmhd.tech",
      },
    ],
  },
};

const skillsMarqueeItems = [
  "BGP",
  "DWDM",
  "MPLS",
  "IS-IS",
  "OSPF",
  "SD-WAN",
  "Python",
  "Ansible",
  "FTTx",
  "Juniper",
  "Huawei",
  "Azure",
  "GCP",
  "Segment Routing",
  "100G",
  "Optical Fibre",
];

export default function Home() {
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
        />
        <Hero />

        {/* Skills marquee strip */}
        <div className="section-blue py-4 overflow-hidden">
          <Marquee
            items={skillsMarqueeItems}
            itemClassName="eyebrow text-off-white/70 hover:text-off-white transition-colors"
          />
        </div>

        <About />
        <Experience />

        {/* Skills marquee between Experience and Projects */}
        <div className="bg-brand-orange py-4 overflow-hidden">
          <Marquee
            items={skillsMarqueeItems}
            reverse
            itemClassName="eyebrow text-white/70 hover:text-white transition-colors"
          />
        </div>

        <Projects />
        <YouTube />
        <Podcasts />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
