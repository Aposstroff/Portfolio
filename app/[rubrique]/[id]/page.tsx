import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../content/navigation";
import { TruffleNetwork } from "../../truffle-network";

type Route = { rubrique: string; id: string };
type PageProps = { params: Promise<Route> };

const pages = projects.map(({ entry, label, section }) => ({
    ...entry,
    rubrique: "projets",
    label,
    section,
    links: [
      ...(entry.demo ? [{ label: "Voir la démo", url: entry.demo }] : []),
      ...(entry.code ? [{ label: "Code source", url: entry.code }] : []),
      ...(entry.links ?? []),
    ],
  }));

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
  const details = page.details ?? [];
  const photos = page.photos ?? [];
  const links = page.links ?? [];

  return (
    <main className="container screen detail-page" id="contenu" tabIndex={-1}>
      <article className={`entry-card entry-${page.rubrique} entry-${page.id}`} data-page-intro>
        <Link className="back-link" href={page.section.href}><span aria-hidden="true">←</span> {page.section.title}</Link>
        <header className="entry-header">
          <p className="entry-label">{page.label}</p>
          <div className="entry-heading">
            <h1>{page.title}</h1>
          </div>
        </header>
        <div className="project-page-content">
            <div className="entry-overview">
              <p className="entry-intro">{page.description}</p>
              {page.technologies.length > 0 && (
                <ul className="tags" aria-label="Technologies">
                  {page.technologies.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </div>
            {page.id === "truffle-ia" && <TruffleNetwork />}
            {details.length > 0 && (
              <div className="entry-details entry-details-full">
                {details.map(({ title, text }) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
              </div>
            )}
            {photos.length > 0 && (
              <section className="project-gallery" aria-labelledby="project-gallery-title">
                <h2 id="project-gallery-title">Images du projet</h2>
                <div className="project-gallery-list">
                  {photos.map(({ src, alt, width, height, caption }) => (
                    <figure className="gallery-image" key={src}>
                      <a href={src} aria-label={`Voir le fichier original · ${caption}`}>
                        <Image src={src} alt={alt} width={width} height={height} unoptimized />
                      </a>
                      <figcaption>{caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
            {links.length > 0 && (
              <section className="project-links" aria-labelledby="project-links-title">
                <h2 id="project-links-title">Liens du projet</h2>
                <ul className="entry-links">
                  {links.map(({ label, url }) => (
                    <li key={url}><a href={url}>{label} <span aria-hidden="true">↗</span></a></li>
                  ))}
                </ul>
              </section>
            )}
        </div>
      </article>
    </main>
  );
}
