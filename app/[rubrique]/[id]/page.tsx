import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolio } from "../../../content/portfolio";
import { projects, sections } from "../../../content/navigation";
import { ContentDeck, PageDeck } from "../../content-deck";
import { chunkBy } from "../../index-screen";

type Route = { rubrique: string; id: string };
type PageProps = { params: Promise<Route> };

const pages = [
  ...projects.map(({ entry, label, section }) => ({
    ...entry,
    rubrique: "projets",
    label,
    section,
    links: [
      ...(entry.demo ? [{ label: "Voir la démo", url: entry.demo }] : []),
      ...(entry.code ? [{ label: "Code source", url: entry.code }] : []),
      ...(entry.links ?? []),
    ],
  })),
  ...portfolio.certifications.map((entry) => ({
    ...entry,
    rubrique: "certifications",
    label: "Certification",
    section: sections.certifications,
    summary: [entry.name, entry.issuer, entry.date].filter(Boolean).join(" · "),
    links: [
      ...(entry.url ? [{ label: "Voir la certification", url: entry.url }] : []),
      ...(entry.links ?? []),
    ],
  })),
  ...portfolio.maths.topics.map((entry) => ({
    ...entry,
    rubrique: "mathematiques",
    label: "Cours de maths",
    section: sections.maths,
  })),
];

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map(({ rubrique, id }) => ({ rubrique, id }));
}

async function getDetail(params: PageProps["params"]) {
  const { rubrique, id } = await params;
  return pages.find((page) => page.rubrique === rubrique && page.id === id) ?? notFound();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { title, description } = await getDetail(params);
  return { title, description };
}

export default async function DetailPage({ params }: PageProps) {
  const page = await getDetail(params);
  const badge = "status" in page ? page.status : "level" in page ? page.level : undefined;
  const details = page.details ?? [];
  const photos = page.photos ?? [];
  const links = page.links ?? [];

  const panels = [
    {
      id: "resume",
      label: "Résumé",
      content: (
        <div className="entry-overview">
          <p className="entry-intro">{page.description}</p>
          {"summary" in page && page.summary && <p className="entry-summary">{page.summary}</p>}
          {"technologies" in page && page.technologies.length > 0 && (
            <ul className="tags" aria-label="Technologies">
              {page.technologies.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </div>
      ),
    },
    ...(details.length > 0 ? [{
      id: "details",
      label: "Détails",
      content: (
        <PageDeck pages={details.map(({ title, text }) => (
          <div className="entry-details">
            <section><h2>{title}</h2><p>{text}</p></section>
          </div>
        ))} />
      ),
    }] : []),
    ...(photos.length > 0 ? [{
      id: "galerie",
      label: "Galerie",
      content: (
        <PageDeck pages={photos.map(({ src, alt, width, height, caption }) => (
          <figure className="gallery-image">
            <a href={src} aria-label={`Voir le fichier original · ${caption}`}>
              <Image src={src} alt={alt} width={width} height={height} unoptimized />
            </a>
            <figcaption>{caption}</figcaption>
          </figure>
        ))} />
      ),
    }] : []),
    ...(links.length > 0 ? [{
      id: "liens",
      label: "Liens",
      content: (
        <PageDeck pages={chunkBy(links, 3).map((group) => (
          <ul className="entry-links" aria-label="Ressources">
            {group.map(({ label, url }) => (
              <li key={url}><a href={url}>{label} <span aria-hidden="true">↗</span></a></li>
            ))}
          </ul>
        ))} />
      ),
    }] : []),
  ];

  return (
    <main className="container screen detail-page" id="contenu" tabIndex={-1}>
      <article className={`entry-card entry-${page.rubrique}`} data-page-intro>
        <Link className="back-link" href={page.section.href}><span aria-hidden="true">←</span> {page.section.title}</Link>
        <header className="entry-header">
          <p className="entry-label">{page.label}</p>
          <div className="entry-heading">
            <h1>{page.title}</h1>
            {badge && <p className="status">{badge}</p>}
          </div>
        </header>
        <ContentDeck key={`${page.rubrique}/${page.id}`} panels={panels} />
      </article>
    </main>
  );
}
