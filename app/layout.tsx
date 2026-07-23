import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kpkconstructions.com"),

  title: "KPK Constructions",

  description:
    "KPK Constructions specializes in residential, commercial, industrial, and renovation projects across Andhra Pradesh and Telangana.",

  keywords: [
    "Construction Company",
    "KPK Constructions",
    "Residential Construction",
    "Commercial Construction",
    "Industrial Construction",
    "Civil Contractors",
    "Vijayawada Builders",
    "Construction Services",
  ],

  authors: [
    {
      name: "KPK Constructions",
    },
  ],

  creator: "KPK Constructions",

  openGraph: {
    title: "KPK Constructions",
    description: "Building Quality That Lasts for Generations.",
    url: "https://kpkconstructions.com",
    siteName: "KPK Constructions",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "KPK Constructions",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "KPK Constructions",
    description: "Building Quality That Lasts for Generations.",
    images: ["/images/hero.jpg"],
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}