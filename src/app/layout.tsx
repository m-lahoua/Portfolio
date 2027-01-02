import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { description, siteUrl, title } from "./site";

const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "500", variable: "--font-mono" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

const image = { url: "/Photos/portrait.png", alt: "Mohammed Lahoua" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: siteUrl },
  authors: [{ name: "Mohammed Lahoua", url: siteUrl }],
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: siteUrl, siteName: "Mohammed Lahoua", type: "website", locale: "en_US", images: [image] },
  twitter: { card: "summary", title, description, images: [image] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              const root = document.documentElement;
              let saved;
              try { saved = localStorage.getItem("theme"); } catch {}
              if (saved === "light" || saved === "dark") {
                root.dataset.theme = saved;
              } else {
                const system = window.matchMedia?.("(prefers-color-scheme: dark)");
                const sync = () => {
                  if (root.dataset.themeSource === "system") root.dataset.theme = system?.matches ? "dark" : "light";
                };
                root.dataset.themeSource = "system";
                sync();
                system?.addEventListener?.("change", sync);
              }
            })()`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
