import type { Metadata } from "next";

/* Next merges metadata shallowly: a route that sets no alternates, openGraph,
   twitter or keywords inherits the root layout's (the portfolio's) wholesale.
   Every non-home route builds its own set here instead. */
export function routeMetadata({
  path,
  title,
  description,
  shareTitle = title,
  shareDescription = description,
  keywords,
  type = "website",
  publishedTime,
  image = { url: "/opengraph-image", alt: "RTM-HD" },
}: {
  path: string;
  title: string;
  description: string;
  shareTitle?: string;
  shareDescription?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  /** "segment-file": the route's own opengraph-image file supplies the image;
      Next uses it only when the metadata object sets no images of its own. */
  image?: "segment-file" | { url: string; alt: string };
}): Metadata {
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      url: path,
      siteName: "RTM-HD",
      locale: "en_US",
      // A page-level openGraph replaces the root one, images included, and
      // only a route's own opengraph-image file would be added back.
      ...(image === "segment-file"
        ? {}
        : { images: [{ url: image.url, width: 1200, height: 630, alt: image.alt }] }),
      ...(type === "article" ? { type, publishedTime } : { type }),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      creator: "@RTM_HD",
      ...(image === "segment-file" ? {} : { images: [image.url] }),
    },
  };
}

/* The product card drawn by src/app/sandglass/opengraph-image.tsx, for the
   product routes that have no image file of their own. */
export const sandglassShareImage = {
  url: "/sandglass/opengraph-image",
  alt: "Sandglass — a calendar-driven hourglass by RTM-HD",
};
