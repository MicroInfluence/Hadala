import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { getSiteUrl } from "@/config/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hadala Nig Ltd | Vehicle Solutions, Consultancies and Contracting",
    template: "%s | Hadala Nig Ltd",
  },
  description:
    "Hadala Nig Ltd, formerly E.T.A Global Projects Ltd, delivers vehicle supply, business consultancies, and general contracting from Abuja, Nigeria.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "Hadala Nig Ltd",
    title: "Hadala Nig Ltd | Vehicle Solutions, Consultancies and Contracting",
    description:
      "Trusted partner to NPF, BCDA, and AUDA-NEPAD for fleet supply, advisory workshops, and contracting.",
    images: [{ url: "/images/hero/hadala-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hadala Nig Ltd",
    description:
      "Vehicle supply, consultancies, and general contracting in Abuja, Nigeria.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
