import type { Metadata, Viewport } from "next";
import { Mona_Sans, Spectral } from "next/font/google";
import "./globals.css";

// Mona Sans speaks for Elide: sharp, institutional, built for interfaces.
const mona = Mona_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mona",
  display: "swap",
});

// Spectral marks words that come from a filing: a refined Times-lineage text face, the way 10-Ks are set.
const spectral = Spectral({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
  display: "swap",
});

const DESCRIPTION =
  "Enter any US ticker. Elide reads five complete, untrimmed 10-K filings in one SubQ Savant call, finds the risk warnings a company quietly deleted, and checks whether the money behind them is still in the footnotes.";

export const metadata: Metadata = {
  metadataBase: new URL("https://elide-sec.vercel.app"),
  title: "Elide: the risks a 10-K stopped mentioning",
  description: DESCRIPTION,
  applicationName: "Elide",
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Elide",
    title: "Elide: the risks a 10-K stopped mentioning",
    description: DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Elide: find the risks a company's 10-K stopped mentioning." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elide: the risks a 10-K stopped mentioning",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E3CC8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mona.variable} ${spectral.variable}`}>
      <body>{children}</body>
    </html>
  );
}
