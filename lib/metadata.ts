import type { Metadata } from "next";
import { profile } from "./data";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const preview = {
    title: `${title} | ${profile.name}`,
    description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: profile.name + " | " + profile.role }],
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...preview, url: path, type: "website" },
    twitter: { ...preview, card: "summary_large_image" },
  };
}
