import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import { portfolio } from "../content/portfolio";
import { detailHref, sections } from "../content/navigation";
import { PortfolioMotion } from "./portfolio-motion";
import { SiteNavigation } from "./site-navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${portfolio.profile.name} · Portfolio`, template: `%s · ${portfolio.profile.name}` },
  description: portfolio.profile.description,
};

const navigation = [
  { ...sections.home, details: [] },
  { ...sections.projects, details: [...portfolio.personalProjects, ...portfolio.trainingProjects].map(({ id }) => detailHref("projets", id)) },
  { ...sections.about, details: [] },
  { ...sections.experience, details: [] },
  { ...sections.certifications, details: [] },
  { ...sections.maths, details: [] },
  { ...sections.information, details: [] },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <header className="site-header">
          <div className="container header-content">
            <span className="brand"><span className="brand-pixel" aria-hidden="true" />Portfolio</span>
            <SiteNavigation items={navigation} />
          </div>
        </header>
        <PortfolioMotion />
        {children}
      </body>
    </html>
  );
}
