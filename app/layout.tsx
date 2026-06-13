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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://nairi.vercel.app",
  ),
  title: {
    default: "NAIRÍ — Armenian Wine",
    template: "%s · NAIRÍ",
  },
  description:
    "NAIRÍ — a high-altitude Areni Noir from Vayots Dzor, Armenia. Six thousand years of winemaking, in a single glass.",
  keywords: ["Armenian wine", "Areni Noir", "Vayots Dzor", "natural wine"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "NAIRÍ — Armenian Wine",
    description: "A high-altitude Areni Noir from Vayots Dzor, Armenia.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nairi.vercel.app",
    siteName: "NAIRÍ",
    locale: "en_US",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
