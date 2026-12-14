"use client";

import { useState, type ReactNode } from "react";

type Panel = { id: string; label: string; content: ReactNode };

export function ContentDeck({ panels }: { panels: Panel[] }) {
  const [active, setActive] = useState(panels[0].id);

  return (
    <>
      {panels.length > 1 && (
        <div className="panel-nav" role="group" aria-label="Contenu de la fiche">
          {panels.map(({ id, label }) => (
            <button key={id} id={`bouton-${id}`} type="button" aria-pressed={id === active} aria-controls={`panneau-${id}`} onClick={() => setActive(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
      {panels.map(({ id, label, content }) => (
        <section key={id} className="entry-panel" id={`panneau-${id}`} aria-label={label} hidden={id !== active}>
          {content}
        </section>
      ))}
    </>
  );
}

export function PageDeck({ pages }: { pages: ReactNode[] }) {
  const [page, setPage] = useState(0);

  if (pages.length <= 1) return pages[0];

  return (
    <>
      {pages.map((content, index) => (
        <div key={index} hidden={page !== index}>{content}</div>
      ))}
      <div className="pagination" role="group" aria-label="Pagination">
        <button type="button" aria-label="Page précédente" aria-disabled={page === 0} onClick={() => setPage(current => Math.max(0, current - 1))}>←</button>
        <span aria-live="polite">Page {page + 1} sur {pages.length}</span>
        <button type="button" aria-label="Page suivante" aria-disabled={page === pages.length - 1} onClick={() => setPage(current => Math.min(pages.length - 1, current + 1))}>→</button>
      </div>
    </>
  );
}