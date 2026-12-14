import { portfolio } from "../../content/portfolio";
import { sections } from "../../content/navigation";
import { IndexScreen } from "../index-screen";

export const metadata = { title: sections.maths.title };

const groups = ["Bases", "Première", "Terminale"] as const;

export default function Maths() {
  const { topics } = portfolio.maths;

  return (
    <IndexScreen title={sections.maths.title} variant="maths-index">
      <p className="math-program-intro">Les {topics.length} chapitres que je souhaite travailler : consolider les bases, parcourir la spécialité maths de Première et de Terminale, puis préparer les maths utiles en informatique et en IA.</p>
      {groups.map((group) => {
        const chapters = topics.filter((topic) => topic.group === group);
        return (
          <section className="math-program-group" key={group} aria-labelledby={`niveau-${group}`}>
            <h2 id={`niveau-${group}`}>{group} <span>{chapters.length} chapitres</span></h2>
            <ul className="details-list topics">
              {chapters.map(({ id, title, description }) => (
                <li key={id}>
                  <div className="math-summary-item">
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </IndexScreen>
  );
}
