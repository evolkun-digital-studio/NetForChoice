import Script from "next/script";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { DOM_PATCH_SCRIPT } from "@/lib/dom-patch";
import { Providers } from "./providers";
import "./styles.css";
export const metadata: Metadata = {
  title: "NetForChoice Data Centers",
  description: "AI-ready data center infrastructure for mission-critical workloads.",
  openGraph: { siteName: "NetForChoice", type: "website" },
  twitter: { card: "summary_large_image" },
  icons: { icon: { url: "/netforchoice-logo-dark.svg", type: "image/svg+xml" } },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="translate-dom-patch"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: DOM_PATCH_SCRIPT }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          precedence="default"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&family=JetBrains+Mono:wght@400&family=Noto+Sans+Arabic:wght@400;500&family=Noto+Sans+Devanagari:wght@400;500&family=Noto+Sans+JP:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
