import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  
  // Basic Metadata
  title: {
    default: `${siteConfig.name} - ${siteConfig.tagline_full}`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.name,
  
  // Manifest & Icons
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/icons/web/favicon.ico", sizes: "any" },
      { url: "/icons/web/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/web/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [
      { url: "/icons/web/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ],
    other: [
      { rel: "mask-icon", url: "/icons/web/icon-192-maskable.png" }
    ]
  },
  
  // Theme Colors
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: siteConfig.manifest.themeColor },
    { media: "(prefers-color-scheme: light)", color: siteConfig.manifest.themeColor }
  ],
  
  // Viewport
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    viewportFit: "cover"
  },
  
  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} - ${siteConfig.tagline_full}`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - AI-powered creative tools`,
        type: "image/png"
      }
    ]
  },
  
  // Twitter
  twitter: {
    card: siteConfig.social.twitterCard as "summary_large_image",
    site: siteConfig.social.twitter,
    creator: siteConfig.social.twitter,
    title: `${siteConfig.name} - ${siteConfig.tagline_full}`,
    description: siteConfig.description,
    images: [siteConfig.twitterImage]
  },
  
  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  
  // Additional Metadata
  category: "technology",
  classification: "AI Tools, Creative Software, Image Generation",
  
  // App Links (for mobile deep linking)
  appLinks: {
    web: {
      url: siteConfig.url,
      should_fallback: true
    }
  },
  
  // Other
  alternates: {
    canonical: siteConfig.url
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={siteConfig.url} />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content={siteConfig.shortName} />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content={siteConfig.manifest.themeColor} />
        <meta name="msapplication-tap-highlight" content="no" />
      </head>
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
