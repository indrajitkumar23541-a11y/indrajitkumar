import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioShell } from "@/components/PortfolioShell";
import {
  PORTFOLIO_SECTIONS,
  ROUTE_SECTION_SLUGS,
  isRouteSectionSlug,
} from "@/lib/sectionNavigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return ROUTE_SECTION_SLUGS.map((section) => ({ section }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const meta = PORTFOLIO_SECTIONS.find((item) => item.id === section);
  if (!meta) return {};

  return {
    title: meta.label,
    alternates: {
      canonical: meta.path,
    },
  };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!isRouteSectionSlug(section)) {
    notFound();
  }

  return <PortfolioShell initialSection={section} />;
}
