import { portfolio } from "./portfolio";

export const sections = {
  home: { href: "/", title: "Accueil", nav: "Accueil" },
  personal: { href: "/projets-personnels/", title: "Projets personnels", nav: "Perso" },
  training: { href: "/projets-de-cours/", title: "Projets de cours", nav: "Cours" },
  certifications: { href: "/certifications/", title: "Certifications", nav: "Certifications" },
  maths: { href: "/mathematiques/", title: "Mathématiques", nav: "Maths" },
} as const;

export const projects = [
  ...portfolio.personalProjects.map((entry) => ({ entry, label: "Projet personnel", section: sections.personal })),
  ...portfolio.trainingProjects.map((entry) => ({ entry, label: "Projet de formation", section: sections.training })),
];

export function detailHref(section: "projets" | "certifications" | "mathematiques", id: string) {
  return `/${section}/${id}/`;
}