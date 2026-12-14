import { portfolio } from "../../content/portfolio";
import { sections } from "../../content/navigation";
import { IndexScreen, ProjectList } from "../index-screen";

export const metadata = { title: sections.projects.title };

export default function Projects() {
  return (
    <IndexScreen title={sections.projects.title} variant="projects-index">
      <section className="project-group personal" aria-labelledby="personal-projects-title">
        <h2 id="personal-projects-title">Projets personnels</h2>
        <ProjectList projects={portfolio.personalProjects} />
      </section>
      <section className="project-group training" aria-labelledby="training-projects-title">
        <h2 id="training-projects-title">Projets de cours</h2>
        <ProjectList projects={portfolio.trainingProjects} />
        {portfolio.revisionSites.length > 0 && (
          <p className="revision-note">Sites de révision créés <span>{portfolio.revisionSites.join(" · ")}</span></p>
        )}
      </section>
    </IndexScreen>
  );
}
