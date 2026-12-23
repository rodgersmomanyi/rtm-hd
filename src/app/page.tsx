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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://rtmhd.tech/#person",
  "name": "Rodgers T. Momanyi",
  "alternateName": "RTM-HD",
  "url": "https://rtmhd.tech",
  "image": {
    "@type": "ImageObject",
    "url": "https://rtmhd.tech/rodgers.jpg",
    "width": 800,
    "height": 1000,
  },
  "jobTitle": "Data Center Technician III",
  "description": "Network Engineer with 8+ years delivering resilient ISP, enterprise, and cloud networks, and former lead of a 19-member multidisciplinary team. Data Center Technician III at Google's Hamina, Finland campus since July 2026.",
  "worksFor": {
    "@type": "Organization",
    "name": "Google",
    "url": "https://www.google.com",
  },
  "alumniOf": [
    { "@type": "Organization", "name": "Juniper Networks" },
    { "@type": "Organization", "name": "Huawei" },
    { "@type": "Organization", "name": "Microsoft Azure" },
    { "@type": "Organization", "name": "Google Cloud" },
  ],
  "knowsAbout": [
    "Network Engineering",
    "BGP Routing",
    "MPLS",
    "DWDM Optical Networks",
    "Cybersecurity",
    "ISP Infrastructure",
    "Data Center Operations",
    "Cloud Networking",
    "OSS BSS Systems",
    "SLA Management",
    "Network Automation",
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Hamina",
    "addressCountry": "FI",
  },
  "sameAs": [
    "https://www.linkedin.com/in/rodgers-momanyi-40033866/",
    "https://www.youtube.com/@RTM-HD",
    "https://github.com/rodgersmomanyi",
    "https://www.instagram.com/rodgersmaverick/",
  ],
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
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
