import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PROFILE } from "@/data/profile";
import { TasteScripts } from "@/components/TasteScripts";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F8F5FA",
};

export const metadata: Metadata = {
  title: `${PROFILE.name}: Senior QA Lead and Quality Engineering Leader`,
  description:
    "Portfolio of Suman Prasad, Senior QA Lead and Certified ScrumMaster with 14+ years in Data Engineering, ETL, API, AWS cloud, and Generative AI testing.",
  openGraph: {
    type: "website",
    title: `${PROFILE.name}: Senior QA Lead and Quality Engineering Leader`,
    description:
      "14+ years delivering Data Engineering, ETL, API, AWS, and Generative AI Quality Engineering across enterprise teams.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const PALETTE_STYLE = `:root {
  --p-bg: #F8F5FA; --p-surface: #EDE5F3; --p-ink: #35243F; --p-muted: #5E5668;
  --p-body: #45404A;
  --p-accent: #9B83B8; --p-accent-2: #E9B7A9; --p-accent-ink: #35243F;
  --p-action: #35243F; --p-action-ink: #F8F5FA;
  --p-inv-bg: #35243F; --p-inv-surface: #453052; --p-inv-ink: #F8F5FA; --p-inv-muted: #CBBED7;
  --p-inv-accent: #E9B7A9; --p-inv-accent-ink: #35243F; --p-inv-action: #9B83B8; --p-inv-action-ink: #F8F5FA;
  --font-display: "Zilla Slab", Georgia, serif;
  --font-text: "Rethink Sans", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.018em;
  --display-tracking-xl: -0.024em;
  --ly-scale: 1.02;
}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-type="service"
      data-radius="soft"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@400;500;600&family=Rethink+Sans:wght@400..600&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <style dangerouslySetInnerHTML={{ __html: PALETTE_STYLE }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);",
          }}
        />
      </head>
      <body>
        {children}
        <TasteScripts />
      </body>
    </html>
  );
}
