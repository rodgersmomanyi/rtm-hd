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
}: {
  path: string;
  title: string;
  description: string;
  shareTitle?: string;
  shareDescription?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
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
      images: [
        { url: "/opengraph-image", width: 1200, height: 630, alt: "RTM-HD" },
      ],
      ...(type === "article" ? { type, publishedTime } : { type }),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      creator: "@RTM_HD",
      images: ["/opengraph-image"],
    },
  };
}
