import { portfolio } from "../../content/portfolio";
import { sections } from "../../content/navigation";
import { IndexScreen, ProjectList } from "../index-screen";

export const metadata = { title: sections.training.title };

export default function TrainingProjects() {
  return (
    <IndexScreen title={sections.training.title} variant="training">
      <ProjectList projects={portfolio.trainingProjects} />
      {portfolio.revisionSites.length > 0 && (
        <p className="revision-note">Sites de révision créés <span>{portfolio.revisionSites.join(" · ")}</span></p>
      )}
    </IndexScreen>
  );
}