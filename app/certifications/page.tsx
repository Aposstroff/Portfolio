import { portfolio } from "../../content/portfolio";
import { sections } from "../../content/navigation";
import { IndexScreen } from "../index-screen";

export const metadata = { title: sections.certifications.title };

export default function Certifications() {
  return (
    <IndexScreen title={sections.certifications.title} variant="certification-index">
      {portfolio.certifications.length ? (
        <ul className="certification-names">
          {portfolio.certifications.map(({ id, title }) => <li key={id}>{title}</li>)}
        </ul>
      ) : <p className="empty">Les certifications seront ajoutées ici.</p>}
    </IndexScreen>
  );
}
