import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--nf-display",
  display: "swap",
  // No metric overrides exist for this family; use a plain narrow fallback.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
});

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--nf-serif",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--nf-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ceylon Odyssey: a field guide to Sri Lanka",
  description:
    "Twelve places in Sri Lanka, from Sigiriya to Arugam Bay, with the best months, travel times between them and which coast to be on each month.",
  openGraph: {
    title: "Ceylon Odyssey: a field guide to Sri Lanka",
    description: "Twelve places, the roads and railways between them, and when to go.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#13221d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
