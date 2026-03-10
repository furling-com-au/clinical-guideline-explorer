import type { Metadata } from "next";
import "./globals.css";
import { AppLayout } from "@/components/layout/AppLayout";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  title: "Clinical Guidelines Explorer",
  description: "Interactive clinical guidelines with calculators, decision trees, and checklists for medical students",
  metadataBase: new URL('https://ppg.justinwong.io'),
  openGraph: {
    title: "Clinical Guidelines Explorer",
    description: "Interactive clinical guidelines with calculators, decision trees, and checklists for medical students",
    url: 'https://ppg.justinwong.io',
    siteName: 'Clinical Guidelines Explorer',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Clinical Guidelines Explorer",
    description: "Interactive clinical guidelines with calculators, decision trees, and checklists for medical students",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AppLayout>{children}</AppLayout>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
