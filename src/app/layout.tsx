import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#141210" },
    { media: "(prefers-color-scheme: dark)", color: "#111110" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.name} | Software Development Engineer & Full-Stack AI Developer`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Official Portfolio of Indrajit Kumar, Software Development Engineer based in Jaipur, India. Creator of Indra-MarketMind, Prago Medical App, VELOCITY X, and Promptly-AI.",
  keywords: [
    "Indrajit Kumar",
    "Indrajit Kumar portfolio",
    "Software Development Engineer",
    "Full-Stack Developer Jaipur",
    "AI Systems Developer",
    "Indra-MarketMind",
    "Prago Medical App",
    "VELOCITY X",
    "Promptly-AI",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.domain }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "KOPQ73sVAanYhhOVZLWN8nFwLSkhCfBEPH-F3y7H4Jw",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png", sizes: "96x96" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "profile",
    url: SITE_CONFIG.domain,
    siteName: "Indrajit Kumar Portfolio",
    title: `${SITE_CONFIG.name} | Software Development Engineer`,
    description:
      "Software Engineer focused on full-stack development, intelligent applications, and building useful products from ideas.",
    images: [
      {
        url: SITE_CONFIG.ogImagePath,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Software Development Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@INDRAJI58504547",
    creator: "@INDRAJI58504547",
    title: `${SITE_CONFIG.name} | Software Development Engineer`,
    description:
      "Software Engineer focused on full-stack development, intelligent applications, and building useful products from ideas.",
    images: [SITE_CONFIG.ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('indrajit-editorial-v3-theme');
    if (stored === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.domain}/#person`,
        name: SITE_CONFIG.name,
        jobTitle: SITE_CONFIG.resumeRole,
        description:
          "Software Development Engineer pursuing B.Tech Computer Science (2023–2027) at Jagannath University, Jaipur, focused on full-stack development, backend systems, and applied AI.",
        url: SITE_CONFIG.domain,
        image: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImagePath}`,
        email: `mailto:${SITE_CONFIG.email}`,
        telephone: SITE_CONFIG.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          addressCountry: "India",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Jagannath University, Jaipur",
        },
        sameAs: [
          SITE_CONFIG.wikidataUrl,
          SITE_CONFIG.googleDevUrl,
          ...SOCIAL_LINKS.filter((l) => l.icon !== "mail").map((l) => l.href),
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.domain}/#website`,
        url: SITE_CONFIG.domain,
        name: "Indrajit Kumar — Official Developer Portfolio",
        publisher: { "@id": `${SITE_CONFIG.domain}/#person` },
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${geistSans.variable} ${geistMono.variable} ${caveat.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
