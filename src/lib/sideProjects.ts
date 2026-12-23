export interface SideProject {
  title: string;
  /** Where it runs, after "Side Project · ". */
  platform: string;
  description: string;
  action: string;
  /** A page of this site ("/sandglass") or another site's full address. */
  href: string;
  /** Pages inside it worth a link of their own. The card then takes the full width. */
  links?: { heading: string; items: { label: string; href: string }[] };
}

/** A show's page on the podcasts site. Those pages are never deleted, so the ids stay good. */
const show = (id: string) => `https://podcasts.rtmhd.tech/podcast/${id}`;

export const sideProjects: SideProject[] = [
  {
    title: "Podcasts",
    platform: "Web + Android + Windows",
    description: "Podcasts and live radio in one player. Start listening without an account.",
    action: "START LISTENING",
    href: "https://podcasts.rtmhd.tech/",
    links: {
      heading: "Popular shows",
      items: [
        { label: "Waveform", href: show("cmtec1w0j002gxxlan09cevx5") },
        { label: "The WAN Show", href: show("cmu3sc9qb02wkvblak3bvc146") },
        { label: "Windows Weekly", href: show("cmtec1mio0024xxlar4341x4r") },
        { label: "MacBreak Weekly", href: show("cmu3x9zrr038nvblaf7gba1kk") },
        { label: "About That", href: show("cmtej2roq0000cwla93uh8eiu") },
        { label: "Where the Internet Lives", href: show("cmtec1a490005xxlapk5fijy4") },
      ],
    },
  },
  {
    title: "Sandglass",
    platform: "Android + Chrome",
    description: "A calendar-driven hourglass — your next event as live falling sand.",
    action: "GET THE APP",
    href: "/sandglass",
  },
  {
    title: "iPDF",
    platform: "Web",
    description:
      "33 free PDF tools: merge, split, compress, convert, edit and sign. Most run entirely in your browser.",
    action: "OPEN THE TOOLS",
    href: "https://ipdf.rtmhd.tech/",
  },
  {
    title: "iIMG",
    platform: "Web",
    description:
      "Compress, resize, crop, convert and edit images in your browser. Your photos never leave your device.",
    action: "OPEN THE TOOLS",
    href: "https://iimg.rtmhd.tech/",
  },
  {
    title: "RTM Radar",
    platform: "Web",
    description:
      "A free live flight map. Search by flight number, airport or aircraft, with positions worldwide.",
    action: "TRACK FLIGHTS",
    href: "https://radar.rtmhd.tech/",
  },
  {
    title: "Games",
    platform: "Web",
    description:
      "Play RTM-HD Galacta in your browser, with cloud saves and verified leaderboards.",
    action: "PLAY",
    href: "https://games.rtmhd.tech/",
  },
  {
    title: "Books",
    platform: "Coming soon",
    description:
      "The Proof-First Library: books that put the check before the claim. Each has a page and a waitlist.",
    action: "SEE THE BOOKS",
    href: "https://books.rtmhd.tech/",
  },
];
