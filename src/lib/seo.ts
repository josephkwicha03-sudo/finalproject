import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Portfolio`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  icons: {
    icon: [
      { url: "/jbk-logo.svg", type: "image/svg+xml" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Portfolio`,
    description: SITE.description,
  },
  twitter: {
    card: "summary",
    title: `${SITE.name} | Portfolio`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};
