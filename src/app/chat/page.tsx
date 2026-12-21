import type { Metadata } from "next";
import { IndraIntelChat } from "@/components/IndraIntelChat";

export const metadata: Metadata = {
  title: "IndraIntel AI Copilot",
  description:
    "Interactive AI assistant configured with verified data on Indrajit Kumar's full-stack architecture, projects, and technical expertise.",
  alternates: {
    canonical: "/chat",
  },
};

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = typeof params.q === "string" ? params.q : undefined;

  return <IndraIntelChat initialQuery={initialQuery} />;
}
