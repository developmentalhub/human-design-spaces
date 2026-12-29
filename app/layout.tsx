import { SiteHeader, SiteFooter } from "./components/SiteChrome";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://humandesignspaces.com"),

  title: "Human Design Spaces | Allied Health & Human-Centred Design",

  description:
    "Allied health-informed environmental design consultancy and architectural visualisation for hospitality, healthcare, aged care, education and accessible environments.",

  applicationName: "Human Design Spaces",

  authors: [{ name: "Robyn Papworth" }],

  openGraph: {
    title: "Human Design Spaces",
    description:
      "Understanding people. Informing spaces. Allied health-informed design consultancy and architectural visualisation.",
    siteName: "Human Design Spaces",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/images/homepage-hero.webp",
        alt: "Exploratory human-centred architectural design concept",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Human Design Spaces",
    description:
      "Human-centred design and allied health consultancy.",
    images: ["/images/homepage-hero.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body><SiteHeader />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter /></body>
    </html>
  );
}
