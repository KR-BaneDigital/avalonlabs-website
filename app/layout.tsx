import type { Metadata, Viewport } from "next";
export const dynamic = "force-dynamic";

import "./globals.css";
import { AttributionCapture } from "@/components/site/attribution-capture";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site-metadata";

export const metadata: Metadata = {
  applicationName: SITE_NAME,
  authors: [{ name: "Avalon Labs LLC", url: SITE_URL }],
  category: "technology",
  creator: "Avalon Labs LLC",
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  publisher: "Avalon Labs LLC",
  robots: {
    follow: process.env.VERCEL_ENV === "production",
    googleBot: {
      follow: process.env.VERCEL_ENV === "production",
      index: process.env.VERCEL_ENV === "production",
      "max-image-preview": "large",
    },
    index: process.env.VERCEL_ENV === "production",
  },
  title: SITE_TITLE,
  verification: {
    google: "0o8wGDqh013iFNlOCJ0SOiLDczE7KeZI6TykBNEb_uA",
  },
};

export const viewport: Viewport = {
  themeColor: "#05070e",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The homepage adds a class to this element before React starts (app/page.tsx).
    <html className="bg-background" lang="en" suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased">
        <AttributionCapture />
        {children}
      </body>
    </html>
  );
}
