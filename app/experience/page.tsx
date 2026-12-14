import { portfolio } from "../../content/portfolio";
import { sections } from "../../content/navigation";

export const metadata = { title: sections.experience.title, description: "Les stages et expériences de Julien Volmerange." };

export default function Experience() {
  return (
    <main className="container editorial-page" id="contenu" tabIndex={-1}>
      <header className="editorial-header" data-page-intro>
        <p className="editorial-kicker">02 / Parcours</p>
        <h1>Expérience<span aria-hidden="true">.</span></h1>
        <p>Mes stages, les missions que j’ai réalisées et les expériences à venir.</p>
      </header>

      <div className="experience-list">
        {portfolio.experiences.map(({ organization, team, period, kind, missions, planned }) => (
          <article className="experience-entry" key={`${organization}-${period ?? "avenir"}`}>
            <div className="experience-meta"><span>{kind}{planned ? " à venir" : ""}</span>{period && <span>{period}</span>}</div>
            <div>
              <h2>{organization}</h2>
              {team && <p className="experience-team">{team}</p>}
              {missions.length > 0 ? (
                <><h3>{planned ? "Axes annoncés pour ce stage" : "Missions réalisées"}</h3><ul className="experience-missions">{missions.map((mission) => <li key={mission}>{mission}</li>)}</ul></>
              ) : (
                <p className="experience-pending">Les missions et réalisations de ce stage seront détaillées ici dès que leur description sera disponible.</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
