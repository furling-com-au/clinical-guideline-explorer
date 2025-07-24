import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppLayout } from "@/components/layout/AppLayout";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clinical Guidelines Explorer",
  description: "Interactive clinical guidelines for healthcare professionals",
  metadataBase: new URL('https://ppg.justinwong.io'),
  openGraph: {
    title: "Clinical Guidelines Explorer",
    description: "Interactive clinical guidelines for healthcare professionals",
    url: 'https://ppg.justinwong.io',
    siteName: 'Clinical Guidelines Explorer',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Clinical Guidelines Explorer",
    description: "Interactive clinical guidelines for healthcare professionals",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppLayout>{children}</AppLayout>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
