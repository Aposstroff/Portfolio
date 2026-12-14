import Link from "next/link";
import { portfolio } from "../../content/portfolio";
import { detailHref, sections } from "../../content/navigation";
import { PageDeck } from "../content-deck";
import { chunkBy, IndexScreen } from "../index-screen";

export const metadata = { title: sections.maths.title };

export default function Maths() {
  const { level, topics } = portfolio.maths;

  return (
    <IndexScreen title={sections.maths.title} variant="maths-index">
      {level && <p className="math-level">Niveau global <strong>{level}</strong></p>}
      {topics.length ? (
        <PageDeck pages={chunkBy(topics, 3).map((group) => (
          <ul className="details-list topics">
            {group.map(({ id, title, description, level: topicLevel }) => (
              <li key={id}>
                <Link className="detail-row" href={detailHref("mathematiques", id)} aria-labelledby={`cours-${id}`}>
                  <div><h2 id={`cours-${id}`}>{title}</h2><p>{description}</p></div>
                  {topicLevel && <span className="status">{topicLevel}</span>}
                  <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        ))} />
      ) : <p className="empty">Les sujets de maths seront ajoutés ici.</p>}
    </IndexScreen>
  );
}