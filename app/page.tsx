import Link from "next/link";
import { portfolio } from "../content/portfolio";
import { sections } from "../content/navigation";
import { AvatarRotation } from "./avatar-rotation";

const directory = [
  { number: "01", href: sections.projects.href, title: "Projets", note: "Ce que je construis" },
  { number: "02", href: sections.about.href, title: "À propos", note: "Qui je suis" },
  { number: "03", href: sections.experience.href, title: "Expérience", note: "Mon parcours en entreprise" },
  { number: "04", href: sections.information.href, title: "Informations", note: "Liens et profils" },
  { number: "05", href: sections.certifications.href, title: "Certifications", note: "Ce que je prépare" },
  { number: "06", href: sections.maths.href, title: "Mathématiques", note: "Mon programme de révision" },
];

export default function Home() {
  const { profile } = portfolio;

  return (
    <main className="portal-home" id="contenu" tabIndex={-1}>
      <section className="portal" aria-labelledby="titre" data-page-intro>
        <div className="portal-meta" aria-hidden="true">
          <span>Portfolio / Julien Volmerange</span>
          <span>BTS SIO SLAM · Bachelor 2e année</span>
        </div>

        <div className="portal-body">
          <div className="portal-identity">
            <p className="portal-marker">Informatique <span aria-hidden="true">✳</span> Quant trading</p>
            <h1 id="titre"><span>Julien</span><span>Volmerange</span></h1>
            <p className="portal-intro">{profile.description}</p>
            <div className="portal-avatar"><AvatarRotation {...profile.avatar} compact /></div>
            <span className="portal-signature" aria-hidden="true">JV<span>.</span></span>
          </div>

          <nav className="portal-directory" aria-label="Explorer le portfolio">
            <p className="portal-directory-title">Choisir une direction <span aria-hidden="true">↘</span></p>
            <ol>
              {directory.map(({ number, href, title, note }) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="portal-number">{number}</span>
                    <span className="portal-link-title">{title}<small>{note}</small></span>
                    <span className="portal-arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="portal-foot">
          <Link href={sections.projects.href}>Commencer par les projets <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
  );
}
