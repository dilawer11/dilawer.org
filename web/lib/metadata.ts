import type { Metadata } from "next";
import type { ContentEntry } from "@/lib/content";

export const siteUrl = "https://dilawer.org";
export const siteName = "Dilawer Ahmed";

type PageMetadata = {
  title: string;
  description?: string;
  path: string;
  type?: "website" | "article" | "profile";
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadata): Metadata {
  const image = {
    url: "/media/og-image.png",
    width: 1200,
    height: 630,
    alt: "Dilawer Ahmed: software engineer and security and privacy researcher",
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName, type, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function citationTags(entry: ContentEntry): Record<string, string | string[]> {
  const venue = entry.publication?.replace(/^In /, "").replace(/[*_]/g, "");
  const venueTag = entry.publicationTypes.includes("2")
    ? "citation_journal_title"
    : "citation_conference_title";
  const pdf = entry.links.find((link) => link.label === "PDF" && link.url.includes("pdf"));

  return {
    citation_title: entry.title,
    citation_author: entry.authors,
    ...(entry.year ? { citation_publication_date: entry.year.toString() } : {}),
    ...(venue ? { [venueTag]: venue } : {}),
    ...(entry.doi ? { citation_doi: entry.doi } : {}),
    ...(pdf ? { citation_pdf_url: new URL(pdf.url, siteUrl).toString() } : {}),
  };
}
