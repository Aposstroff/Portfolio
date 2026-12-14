"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; title: string; nav: string; details: string[] };

const normalize = (href: string) => href.replace(/\/$/, "") || "/";

export function SiteNavigation({ items }: { items: NavItem[] }) {
  const pathname = normalize(usePathname());

  return (
    <nav aria-label="Navigation principale">
      <div className="nav-desktop">
        {items.map(({ href, title, nav, details }) => {
          const currentPage = pathname === normalize(href);
          const currentSection = details.some((detail) => normalize(detail) === pathname);
          return (
            <Link key={href} href={href} aria-label={title === nav ? undefined : `${nav} — ${title}`} aria-current={currentPage ? "page" : currentSection ? "location" : undefined}>
              {nav}
            </Link>
          );
        })}
      </div>
      <details className="nav-mobile" key={pathname}>
        <summary>Menu <span aria-hidden="true">☰</span></summary>
        <div className="nav-mobile-links">
          {items.map(({ href, title, nav, details }) => {
            const currentPage = pathname === normalize(href);
            const currentSection = details.some((detail) => normalize(detail) === pathname);
            return (
              <Link key={href} href={href} aria-label={title === nav ? undefined : `${nav} — ${title}`} aria-current={currentPage ? "page" : currentSection ? "location" : undefined}>
                {title}
              </Link>
            );
          })}
        </div>
      </details>
    </nav>
  );
}
