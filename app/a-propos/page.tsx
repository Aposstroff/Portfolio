import Link from "next/link";
import { portfolio } from "../../content/portfolio";
import { sections } from "../../content/navigation";
import { AvatarRotation } from "../avatar-rotation";

export const metadata = { title: sections.about.title, description: "Le parcours et les centres d’intérêt de Julien Volmerange." };

export default function About() {
  const { profile } = portfolio;

  return (
    <main className="container editorial-page" id="contenu" tabIndex={-1}>
      <header className="editorial-header" data-page-intro>
        <p className="editorial-kicker">01 / Portrait</p>
        <h1>À propos<span aria-hidden="true">.</span></h1>
        <p>Un peu plus que les lignes de code : mon parcours, mes projets et ce qui m’intéresse.</p>
      </header>

      <div className="about-layout">
        <div className="about-copy">
          <section>
            <h2>Qui je suis</h2>
            <p>Je m’appelle {profile.name}. Après un BTS SIO option SLAM, je suis en deuxième année de Bachelor informatique. Je travaille sur des projets de développement, dont Truffle.</p>
          </section>
          <section>
            <h2>Mon objectif</h2>
            <p>Je souhaite travailler dans le quant trading. Mes projets informatiques me permettent de développer mes compétences en programmation et d’explorer les données de marché.</p>
            <Link className="text-link" href={sections.projects.href}>Voir mes projets <span aria-hidden="true">↗</span></Link>
          </section>
          <section>
            <h2>En dehors du code</h2>
            <p>La musique fait aussi partie de mes centres d’intérêt.</p>
            <ul className="interest-list" aria-label="Centres d’intérêt">
              {profile.interests.map((interest) => <li key={interest}>{interest}</li>)}
            </ul>
          </section>
        </div>
        <div className="about-portrait"><AvatarRotation {...profile.avatar} /></div>
      </div>
    </main>
  );
}
