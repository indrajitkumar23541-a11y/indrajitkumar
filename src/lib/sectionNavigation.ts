export type PortfolioSectionId =
  | "hero"
  | "about"
  | "projects"
  | "skills"
  | "education"
  | "contact";

export const PORTFOLIO_SECTIONS: ReadonlyArray<{
  id: PortfolioSectionId;
  index: string;
  label: string;
  path: string;
}> = [
  { id: "hero", index: "01", label: "Home", path: "/" },
  { id: "about", index: "02", label: "About", path: "/about" },
  { id: "projects", index: "03", label: "Projects", path: "/projects" },
  { id: "skills", index: "04", label: "Skills", path: "/skills" },
  { id: "education", index: "05", label: "Education", path: "/education" },
  { id: "contact", index: "06", label: "Contact", path: "/contact" },
];

export const ROUTE_SECTION_SLUGS = [
  "about",
  "projects",
  "skills",
  "education",
  "contact",
] as const;

export type RouteSectionSlug = (typeof ROUTE_SECTION_SLUGS)[number];

export function isRouteSectionSlug(value: string): value is RouteSectionSlug {
  return (ROUTE_SECTION_SLUGS as readonly string[]).includes(value);
}

export function getPathForSection(id: PortfolioSectionId): string {
  return PORTFOLIO_SECTIONS.find((item) => item.id === id)?.path ?? "/";
}

export function getSectionIdFromPath(pathname: string): PortfolioSectionId | null {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (normalized.startsWith("/projects/")) {
    return "projects";
  }
  const match = PORTFOLIO_SECTIONS.find((item) => item.path === normalized);
  return match ? match.id : null;
}

let navLock: { id: PortfolioSectionId; targetTop: number; until: number } | null = null;

export function getActiveProgrammaticScrollLock(): PortfolioSectionId | null {
  if (!navLock) return null;
  if (
    performance.now() > navLock.until ||
    Math.abs(window.scrollY - navLock.targetTop) < 8
  ) {
    navLock = null;
    return null;
  }
  return navLock.id;
}

export function scrollToPortfolioSection(
  id: PortfolioSectionId,
  behavior: ScrollBehavior = "smooth",
  headerHeight = 64
) {
  if (typeof window === "undefined") return;

  const targetTop =
    id === "hero"
      ? 0
      : (() => {
          const el = document.getElementById(id);
          if (!el) return null;
          return Math.max(
            0,
            Math.round(el.getBoundingClientRect().top + window.scrollY - headerHeight)
          );
        })();

  if (targetTop === null) return;

  if (behavior === "smooth") {
    navLock = {
      id,
      targetTop,
      until: performance.now() + 900,
    };
  } else {
    navLock = null;
  }

  const nextPath = getPathForSection(id);
  if (window.location.pathname !== nextPath || window.location.hash) {
    window.history.replaceState(null, "", nextPath);
  }

  window.dispatchEvent(
    new CustomEvent<PortfolioSectionId>("portfolio:section-change", {
      detail: id,
    })
  );

  window.scrollTo({ top: targetTop, behavior });
}
