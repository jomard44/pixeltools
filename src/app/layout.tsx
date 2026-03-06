import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PixelTools — Free Online Image Editing Tools",
    template: "%s | PixelTools",
  },
  description:
    "Free online image tools — compress, resize, convert, crop, and edit images instantly in your browser. No uploads, 100% private. PNG, JPG, WebP, HEIC & more.",
  keywords: [
    "image compressor",
    "image resizer",
    "png to jpg",
    "remove background",
    "image converter",
    "crop image online",
    "compress image",
    "resize image",
    "webp to png",
    "heic to jpg",
  ],
  authors: [{ name: "PixelTools" }],
  creator: "PixelTools",
  metadataBase: new URL("https://pexiltools.site"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pexiltools.site",
    siteName: "PixelTools",
    title: "PixelTools — Free Online Image Editing Tools",
    description:
      "Free online image tools — compress, resize, convert, crop, and edit images instantly in your browser.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PixelTools — Free Online Image Editing Tools",
    description:
      "Free online image tools — compress, resize, convert, crop, and edit images instantly in your browser.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-9587370950538764" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9587370950538764"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
