"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; title: string; nav: string; details: string[] };

const normalize = (href: string) => href.replace(/\/$/, "") || "/";

export function SiteNavigation({ items }: { items: NavItem[] }) {
  const pathname = normalize(usePathname());

  return (
    <nav aria-label="Navigation principale">
      {items.map(({ href, title, nav, details }) => {
        const currentPage = pathname === normalize(href);
        const currentSection = details.some((detail) => normalize(detail) === pathname);

        return (
          <Link
            key={href}
            href={href}
            aria-label={title === nav ? undefined : `${nav} — ${title}`}
            aria-current={currentPage ? "page" : currentSection ? "location" : undefined}
          >
            {nav}
          </Link>
        );
      })}
    </nav>
  );
}