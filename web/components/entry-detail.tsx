/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { JSX } from "react";
import { BibtexBlock } from "@/components/bibtex-block";
import { formatEntryMeta } from "@/components/entry-meta";
import { LinkPills } from "@/components/link-pills";
import { PublicationList } from "@/components/publication-list";
import { PublicationMeta } from "@/components/publication-meta";
import type { ContentEntry } from "@/lib/content";

type EntryDetailProps = {
  entry: ContentEntry;
  backHref: string;
  backLabel: string;
  relatedEntries?: ContentEntry[];
};

export function EntryDetail({
  entry,
  backHref,
  backLabel,
  relatedEntries = [],
}: EntryDetailProps): JSX.Element {
  return (
    <div className="detail-shell">
      <section className="section-card">
        <div className="detail-header">
          <Link href={backHref} className="detail-back">
            ← {backLabel}
          </Link>
          <p className="eyebrow">{entry.kind}</p>
          <h1>{entry.title}</h1>
          {entry.kind === "publication" ? (
            <PublicationMeta entry={entry} />
          ) : (
            <p className="section-copy">{formatEntryMeta(entry, "detail")}</p>
          )}
          <LinkPills links={entry.links} />
        </div>
      </section>

      {entry.featuredAssetUrl && !entry.bodyHtml.includes(entry.featuredAssetUrl) ? (
        <section className="section-card entry-detail">
          <img src={entry.featuredAssetUrl} alt={entry.title} />
        </section>
      ) : null}

      {(entry.summary || entry.bodyHtml) ? (
        <section className="section-card entry-detail">
          <div className="entry-detail-content detail-prose">
            {entry.summary ? <p className="section-copy">{entry.summary}</p> : null}
            {entry.abstract ? (
              <div className="detail-block">
                <h2>Abstract</h2>
                <p>{entry.abstract}</p>
              </div>
            ) : null}
            {entry.bodyHtml ? (
              <div
                className="prose-block"
                dangerouslySetInnerHTML={{ __html: entry.bodyHtml }}
              />
            ) : null}
          </div>
        </section>
      ) : null}

      {entry.bibtex ? (
        <section className="section-card">
          <BibtexBlock bibtex={entry.bibtex} />
        </section>
      ) : null}

      {relatedEntries.length > 0 ? (
        <section className="section-card detail-block">
          <h2>{entry.kind === "project" ? "Related publications" : "Related projects"}</h2>
          {entry.kind === "project" ? (
            <PublicationList entries={relatedEntries} />
          ) : (
            <ul className="related-list">
              {relatedEntries.map((project) => (
                <li key={project.slug}>
                  <Link className="entry-title" href={`/projects/${project.slug}/`}>
                    {project.title}
                  </Link>
                  {project.summary ? <p className="entry-summary">{project.summary}</p> : null}
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}
    </div>
  );
}
