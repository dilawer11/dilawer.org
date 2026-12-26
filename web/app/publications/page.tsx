import { CollectionPage } from "@/components/collection-page";
import { PublicationExplorer } from "@/components/publication-explorer";
import { getPublications } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Publications",
  description:
    "Dilawer Ahmed's research on IoT, voice assistant and web privacy, published at USENIX Security, IEEE S&P, PETS and ASIA CCS.",
  path: "/publications/",
});

export default async function PublicationsPage() {
  const publications = await getPublications();

  return (
    <CollectionPage
      eyebrow="Research"
      title="Publications"
      description="Conference papers, posters, and research outputs across security, privacy, and real-world systems."
    >
      <PublicationExplorer entries={publications} />
    </CollectionPage>
  );
}
