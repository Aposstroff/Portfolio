import { portfolio } from "./portfolio";

export const sections = {
  home: { href: "/", title: "Accueil", nav: "Accueil" },
  projects: { href: "/projets/", title: "Projets", nav: "Projets" },
  about: { href: "/a-propos/", title: "À propos", nav: "À propos" },
  experience: { href: "/experience/", title: "Expérience", nav: "Expérience" },
  certifications: { href: "/certifications/", title: "Certifications", nav: "Certifications" },
  maths: { href: "/mathematiques/", title: "Mathématiques", nav: "Maths" },
  information: { href: "/informations/", title: "Informations", nav: "Infos" },
} as const;

export const projects = [
  ...portfolio.personalProjects.map((entry) => ({ entry, label: "Projet personnel", section: sections.projects })),
  ...portfolio.trainingProjects.map((entry) => ({ entry, label: "Projet de cours", section: sections.projects })),
];

export function detailHref(section: "projets", id: string) {
  return `/${section}/${id}/`;
}
