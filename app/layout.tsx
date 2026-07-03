import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0B1D3A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "TEEDIN DD — Verified Property Across India, UAE & Thailand",
  description:
    "Buy, rent and invest in verified residential & commercial property across India, UAE and Thailand. Escrow-backed transactions, legal checks, and WhatsApp-direct leads.",
  keywords: [
    "TEEDIN DD",
    "buy property Thailand",
    "invest UAE real estate",
    "buy land India",
    "cross-border real estate",
    "verified property listings",
    "commercial property",
    "residential property",
    "international property investment",
  ],
  authors: [{ name: "TEEDIN DD" }],
  creator: "TEEDIN DD",
  publisher: "TEEDIN DD",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: {
    canonical: "https://teedindd.com",
    languages: {
      "en-US": "https://teedindd.com",
      "hi-IN": "https://teedindd.com/?lang=hi",
      "ar-AE": "https://teedindd.com/?lang=ar",
      "th-TH": "https://teedindd.com/?lang=th",
    },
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
  openGraph: {
    type: "website",
    siteName: "TEEDIN DD",
    title: "TEEDIN DD — Verified Property Across India, UAE & Thailand",
    description:
      "Buy, rent or invest across three markets with one verified process — legal checks, escrow-backed closing, WhatsApp-direct leads.",
    url: "https://teedindd.com",
    images: [
      {
        url: "https://teedindd.com/og-image.jpg", // Placeholder for actual OG image
        width: 1200,
        height: 630,
        alt: "TEEDIN DD Real Estate",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "TEEDIN DD — Verified Property Across India, UAE & Thailand",
    description: "Cross-border property, verified end to end.",
    creator: "@teedindd",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-region="in" data-lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&family=Noto+Sans+Thai:wght@400;600;700&family=Noto+Naskh+Arabic:wght@500;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "TEEDIN DD",
              description:
                "Cross-border property brokerage serving India, UAE and Thailand with verified listings and legal-checked transactions.",
              areaServed: [
                { "@type": "Country", name: "India" },
                { "@type": "Country", name: "United Arab Emirates" },
                { "@type": "Country", name: "Thailand" },
              ],
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
