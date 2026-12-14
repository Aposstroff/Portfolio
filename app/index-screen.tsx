import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { detailHref } from "../content/navigation";
import { portfolio } from "../content/portfolio";
import { PageDeck } from "./content-deck";

type Project = (typeof portfolio.personalProjects)[number];

export function chunkBy<T>(items: T[], size: number) {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, (index + 1) * size)
  );
}

export function IndexScreen({ title, variant, children }: { title: string; variant: string; children: ReactNode }) {
  return (
    <main className={`container screen index-screen ${variant}`} id="contenu" tabIndex={-1}>
      <section className="index-panel" aria-labelledby="titre" data-page-intro>
        <h1 className="section-title" id="titre">{title}</h1>
        {children}
      </section>
    </main>
  );
}

export function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return <p className="empty">Les projets seront ajoutés ici.</p>;

  return (
    <PageDeck pages={chunkBy(projects, 2).map((group) => (
      <ul className="project-list">
        {group.map(({ id, title, description, technologies, photos }) => (
          <li key={id}>
            <Link className="project-card" href={detailHref("projets", id)} aria-labelledby={`projet-${id}`}>
              {photos?.[0] && (
                <Image className="project-cover" src={photos[0].src} alt="" width={photos[0].width} height={photos[0].height} unoptimized />
              )}
              <div className="project-content">
                <h2 id={`projet-${id}`}>{title}</h2>
                <p>{description}</p>
                <ul className="tags" aria-label="Technologies">
                  {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <span className="arrow" aria-hidden="true">→</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    ))} />
  );
}