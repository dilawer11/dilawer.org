import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryDetail } from "@/components/entry-detail";
import { getProjectBySlug, getProjects, getPublicationsForProject } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${slug}/`,
    type: "article",
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <EntryDetail
      entry={project}
      backHref="/projects/"
      backLabel="All projects"
      relatedEntries={await getPublicationsForProject(project)}
    />
  );
}
