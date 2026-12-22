import { CERTIFICATIONS, EDUCATION_DATA, PROJECTS, SITE_CONFIG } from "@/data/portfolio";

export function getFallbackMarkdownReply(queryText: string): string {
  const lower = queryText.toLowerCase();

  if (
    lower.includes("resume") ||
    lower.includes("cv") ||
    lower.includes("biodata") ||
    lower.includes("pdf")
  ) {
    return [
      "**Official Verified Resume:** Indrajit's latest ATS-compliant resume is ready to view or download:",
      `- [View or Download Resume PDF](${SITE_CONFIG.resumePath})`,
      `- Email: [${SITE_CONFIG.email}](mailto:${SITE_CONFIG.email})`,
    ].join("\n");
  }

  if (
    lower.includes("kon hai") ||
    lower.includes("kaun hai") ||
    lower.includes("who is") ||
    lower.includes("about") ||
    lower.includes("intro") ||
    lower.includes("bare me") ||
    lower.includes("baare me") ||
    lower.includes("batao") ||
    lower.includes("tell me about")
  ) {
    return [
      `**${SITE_CONFIG.name}** is a **${SITE_CONFIG.role}** pursuing ${EDUCATION_DATA.degree} (${EDUCATION_DATA.period}) at ${EDUCATION_DATA.institution}.`,
      "- **Focus:** Full-Stack Web Development, Backend Systems & Applied AI Integration.",
      `- **Featured Work:** ${PROJECTS.map((p) => p.name).join(", ")}.`,
      `- **Resume:** [Open Resume PDF](${SITE_CONFIG.resumePath})`,
    ].join("\n");
  }

  if (
    lower.includes("education") ||
    lower.includes("college") ||
    lower.includes("university") ||
    lower.includes("padhai") ||
    lower.includes("degree") ||
    lower.includes("b.tech") ||
    lower.includes("jagannath")
  ) {
    return [
      `**Education:** ${EDUCATION_DATA.degree} at **${EDUCATION_DATA.institution}** (${EDUCATION_DATA.period}).`,
      `- **Coursework:** ${EDUCATION_DATA.coursework.join(", ")}.`,
      `- **Certifications:** ${CERTIFICATIONS.map((c) => `${c.title} (${c.date})`).join("; ")}.`,
    ].join("\n");
  }

  if (
    lower.includes("ai") ||
    lower.includes("llm") ||
    lower.includes("rag") ||
    lower.includes("gemini") ||
    lower.includes("groq")
  ) {
    return [
      "**AI & LLM Integration Experience:**",
      "- **Financial Sentiment NLP:** Correlating live financial news sentiment with market volatility in **Indra-MarketMind**.",
      "- **Healthcare AI:** Diagnostic assistance and clinical workflow automation in **Prago Medical App**.",
      "- **Cloud & Local LLMs:** Groq API, Google Gemini API, OpenAI API, Ollama & Llama 3, Qwen, RAG pipelines, PyTorch, and TensorFlow.",
    ].join("\n");
  }

  if (
    lower.includes("available") ||
    lower.includes("internship") ||
    lower.includes("job") ||
    lower.includes("hire") ||
    lower.includes("role") ||
    lower.includes("naukri")
  ) {
    return `**Hiring Status:** Indrajit is **${SITE_CONFIG.availability}** (Remote or On-site from ${SITE_CONFIG.location}). Reach out at [${SITE_CONFIG.email}](mailto:${SITE_CONFIG.email}).`;
  }

  if (
    lower.includes("stand out") ||
    lower.includes("fresher") ||
    lower.includes("why") ||
    lower.includes("advantages")
  ) {
    return [
      "**Key Strengths:**",
      "- **End-to-End Product Execution:** Built and deployed Indra-MarketMind, Prago Medical App, VELOCITY X, and Promptly-AI.",
      "- **CS & DSA Foundations:** Strong problem-solving in C++, OOP, DBMS, Operating Systems, and system architecture.",
      "- **Full-Stack + AI:** Combines Next.js/React, Node.js/FastAPI, and practical LLM/RAG workflows.",
    ].join("\n");
  }

  if (
    lower.includes("project") ||
    lower.includes("work") ||
    lower.includes("portfolio") ||
    lower.includes("prago") ||
    lower.includes("marketmind") ||
    lower.includes("velocity") ||
    lower.includes("promptly") ||
    lower.includes("kya banaya")
  ) {
    return [
      "**Featured Engineering Projects:**",
      ...PROJECTS.map(
        (p) =>
          p.liveUrl
            ? `- **[${p.name}](${p.liveUrl}):** ${p.tagline} ([GitHub](${p.githubUrl}))`
            : `- **[${p.name}](${p.githubUrl}):** ${p.tagline}`
      ),
    ].join("\n");
  }

  if (
    lower.includes("contact") ||
    lower.includes("email") ||
    lower.includes("reach") ||
    lower.includes("phone") ||
    lower.includes("number") ||
    lower.includes("sampark") ||
    lower.includes("call")
  ) {
    return [
      "**Contact Information:**",
      `- **Email:** [${SITE_CONFIG.email}](mailto:${SITE_CONFIG.email})`,
      `- **Phone:** ${SITE_CONFIG.phone}`,
      `- **Discord:** ${SITE_CONFIG.discordUsername}`,
      `- **Resume:** [Download Resume PDF](${SITE_CONFIG.resumePath})`,
      "- **Location:** Jaipur, Rajasthan, India",
    ].join("\n");
  }

  return [
    `**Core Specialty:** ${SITE_CONFIG.name} specializes in **Full-Stack Development** (React, Next.js, TypeScript, Node.js, FastAPI) and **AI Integration** (LLMs, RAG, Gemini, Groq).`,
    `He is pursuing B.Tech CSE (2023–2027) at Jagannath University, Jaipur. You can [view his resume](${SITE_CONFIG.resumePath}) or email [${SITE_CONFIG.email}](mailto:${SITE_CONFIG.email}).`,
  ].join("\n\n");
}
