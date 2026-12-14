import Link from "next/link";
import { portfolio } from "../content/portfolio";
import { sections } from "../content/navigation";
import { AvatarRotation } from "./avatar-rotation";

export default function Home() {
  const { profile } = portfolio;

  return (
    <main className="container screen home-screen" id="contenu" tabIndex={-1}>
      <section className="hero" aria-labelledby="titre" data-page-intro>
        <div className="hero-copy">
          <h1 id="titre">{profile.name}</h1>
          <p className="hero-description">{profile.description}</p>
          <ul className="hero-interests" aria-label="Centres d’intérêt">
            {profile.interests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
          <div className="hero-links">
            <Link className="main-button" href={sections.personal.href}>Voir mes projets <span aria-hidden="true">→</span></Link>
            {profile.links.map(({ label, url }) => <a className="secondary-button" key={url} href={url}>{label} <span aria-hidden="true">↗</span></a>)}
          </div>
        </div>
        <AvatarRotation {...profile.avatar} />
      </section>
    </main>
  );
}