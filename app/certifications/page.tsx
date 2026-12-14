import Link from "next/link";
import { portfolio } from "../../content/portfolio";
import { detailHref, sections } from "../../content/navigation";
import { PageDeck } from "../content-deck";
import { chunkBy, IndexScreen } from "../index-screen";

export const metadata = { title: sections.certifications.title };

export default function Certifications() {
  return (
    <IndexScreen title={sections.certifications.title} variant="certification-index">
      {portfolio.certifications.length ? (
        <PageDeck pages={chunkBy(portfolio.certifications, 3).map((group) => (
          <ul className="details-list certifications">
            {group.map(({ id, title, description, status }) => (
              <li key={id}>
                <Link className="detail-row" href={detailHref("certifications", id)} aria-labelledby={`certif-${id}`}>
                  <div><h2 id={`certif-${id}`}>{title}</h2><p>{description}</p></div>
                  <span className="status">{status}</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        ))} />
      ) : <p className="empty">Les certifications seront ajoutées ici.</p>}
    </IndexScreen>
  );
}