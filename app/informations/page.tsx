import Link from "next/link";
import { portfolio } from "../../content/portfolio";
import { sections } from "../../content/navigation";

export const metadata = { title: sections.information.title, description: "Les liens et documents de Julien Volmerange." };

export default function Information() {
  const { profile } = portfolio;
  const github = profile.links.find((link) => link.label === "GitHub");

  return (
    <main className="container editorial-page" id="contenu" tabIndex={-1}>
      <header className="editorial-header" data-page-intro>
        <p className="editorial-kicker">03 / Ressources</p>
        <h1>Informations<span aria-hidden="true">.</span></h1>
        <p>Mes profils et les autres endroits où découvrir mon travail.</p>
      </header>

      <div className="information-list">
        <section>
          <h2>Me retrouver</h2>
          {github && <a href={github.url} className="information-row"><span>GitHub</span><small>Mes dépôts et projets</small><span aria-hidden="true">↗</span></a>}
          {profile.linkedin && <a href={profile.linkedin} className="information-row"><span>LinkedIn</span><small>Mon profil professionnel</small><span aria-hidden="true">↗</span></a>}
        </section>
        <section>
          <h2>Continuer la visite</h2>
          <Link href={sections.projects.href} className="information-row"><span>Projets</span><small>Applications et réalisations</small><span aria-hidden="true">→</span></Link>
          <Link href={sections.experience.href} className="information-row"><span>Expérience</span><small>Stages et parcours</small><span aria-hidden="true">→</span></Link>
        </section>
      </div>
    </main>
  );
}
