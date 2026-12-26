import type { MetadataRoute } from "next";
import { getProjects, getPublications } from "@/lib/content";
import { siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, publications] = await Promise.all([getProjects(), getPublications()]);

  return [
    "/",
    "/publications/",
    "/projects/",
    ...publications.map((entry) => `/publications/${entry.slug}/`),
    ...projects.map((entry) => `/projects/${entry.slug}/`),
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}
