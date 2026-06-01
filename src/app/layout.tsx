import type { Metadata } from "next";
import { Montserrat, Open_Sans, Lora } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  style: ["normal", "italic"],
  display: "swap",
});

const SITE_URL = "https://www.thelighthouseusa.org";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "The Lighthouse USA — Guiding Legal Immigrants to a Confident Future",
  description:
    "The Lighthouse USA walks alongside legal immigrants, connecting them with the partners, programs, and institutions that turn arrival into belonging.",
  openGraph: {
    title:
      "The Lighthouse USA — Guiding Legal Immigrants to a Confident Future",
    description:
      "The Lighthouse USA walks alongside legal immigrants, connecting them with the partners, programs, and institutions that turn arrival into belonging.",
    url: SITE_URL,
    siteName: "The Lighthouse USA",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Lighthouse USA — Your guide on the journey home.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "The Lighthouse USA — Guiding Legal Immigrants to a Confident Future",
    description:
      "The Lighthouse USA walks alongside legal immigrants, connecting them with the partners, programs, and institutions that turn arrival into belonging.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${openSans.variable} ${lora.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
