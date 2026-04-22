import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const heading = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

const body = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ticket-to-paradise.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ticket to Paradise",
  description: "Путешествие, которое начинается с доверия",
  openGraph: {
    title: "Ticket to Paradise",
    description:
      "4 дня и 3 ночи в уединённом месте с волшебной и спокойной атмосферой, спрятанном от лишнего шума и внимания.",
    url: siteUrl,
    siteName: "Ticket to Paradise",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Ticket to Paradise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ticket to Paradise",
    description: "Путешествие, которое начинается с доверия",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
