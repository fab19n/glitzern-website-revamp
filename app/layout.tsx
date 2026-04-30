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
  title: 'Glitzern Technologies',
  description: 'Reliable, quality-driven software for businesses across India and beyond. Ethical practice. Expert teams. Real results.',
  keywords: ['Glitzern', 'technologies', 'india tech company', 'Software Development', "software development company India",
  "custom software development Tiruchirappalli",
  "web development Tamil Nadu",
  "mobile app development India",
  "IT consulting India",
  "cloud solutions India"],
  authors: [{ name: 'Glitzern Technologies' }],
  icons: {
    icon: '/web-app-manifest-192x192.png',
    shortcut: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
}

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
