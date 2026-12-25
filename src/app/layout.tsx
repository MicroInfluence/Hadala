import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { getSiteUrl } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hadala Nig Ltd — Vehicle Solutions, Consultancies & Contracting",
    template: "%s | Hadala Nig Ltd",
  },
  description:
    "Hadala Nig Ltd (formerly E.T.A Global Projects Ltd) delivers institutional vehicle solutions, strategic general consultancies, and turnkey contracting services across Nigeria from Abuja, FCT.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "Hadala Nig Ltd",
    title: "Hadala Nig Ltd — Vehicle Solutions, Consultancies & Contracting",
    description:
      "Trusted partner to NPF, BCDA, and AUDA-NEPAD for institutional fleet supply, advisory workshops, and turnkey infrastructure contracts.",
    images: [{ url: "/images/hero/hadala-hero.jpg", width: 1200, height: 675 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hadala Nig Ltd",
    description:
      "Institutional fleet supply, strategic consultancies, and general contracting in Abuja, Nigeria.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
