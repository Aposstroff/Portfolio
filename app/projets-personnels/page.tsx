import { portfolio } from "../../content/portfolio";
import { sections } from "../../content/navigation";
import { IndexScreen, ProjectList } from "../index-screen";

export const metadata = { title: sections.personal.title };

export default function PersonalProjects() {
  return (
    <IndexScreen title={sections.personal.title} variant="personal">
      <ProjectList projects={portfolio.personalProjects} />
    </IndexScreen>
  );
}