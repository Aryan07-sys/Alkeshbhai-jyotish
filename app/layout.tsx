
import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-heading",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Santoshi Krupa Jyotish | Vedic Astrology",
    template: "%s | Santoshi Krupa Jyotish",
  },

  description:
    "Get personalized Vedic astrology consultations, Kundli analysis, marriage astrology, career guidance, relationship guidance and Kundli matching.",

  keywords: [
    "Santoshi Krupa Jyotish",
    "Vedic Astrology",
    "Astrology Consultation",
    "Kundli Analysis",
    "Kundli Matching",
    "Marriage Astrology",
    "Career Guidance",
    "Vastu Consultation",
  ],

  openGraph: {
    title: "Santoshi Krupa Jyotish | Vedic Astrology",
    description:
      "Personalized Vedic astrology guidance and consultations.",
    siteName: "Santoshi Krupa Jyotish",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
