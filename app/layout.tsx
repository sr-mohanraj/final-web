import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fraunces, inter, jetbrainsMono } from "@/lib/fonts";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { InstallBanner } from "@/components/InstallPrompt";
import { Analytics } from "@/components/Analytics";
import { SITE_URL } from "@/lib/site";
import company from "@/data/company.json";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "United Enterprises | Seafood Processing & Frozen Fish Export",
    template: "%s | United Enterprises",
  },
  description: company.description,
  keywords: [
    "seafood export",
    "frozen fish export India",
    "shrimp exporter",
    "cold storage Chennai",
    "IQF seafood processing",
    "United Enterprises",
  ],
  authors: [{ name: "United Enterprises" }],
  applicationName: "United Enterprises",
  manifest: "/manifest.webmanifest",
  icons: {
    other: [
      { rel: "apple-touch-startup-image", url: "/splash/splash-640x1136.png", media: "(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)" },
      { rel: "apple-touch-startup-image", url: "/splash/splash-750x1334.png", media: "(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)" },
      { rel: "apple-touch-startup-image", url: "/splash/splash-1170x2532.png", media: "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" },
      { rel: "apple-touch-startup-image", url: "/splash/splash-1179x2556.png", media: "(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" },
      { rel: "apple-touch-startup-image", url: "/splash/splash-1284x2778.png", media: "(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" },
      { rel: "apple-touch-startup-image", url: "/splash/splash-1290x2796.png", media: "(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" },
      { rel: "apple-touch-startup-image", url: "/splash/splash-1536x2048.png", media: "(device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)" },
      { rel: "apple-touch-startup-image", url: "/splash/splash-1668x2388.png", media: "(device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)" },
      { rel: "apple-touch-startup-image", url: "/splash/splash-2048x2732.png", media: "(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)" },
    ],
  },
  openGraph: {
    type: "website",
    siteName: "United Enterprises",
    title: "United Enterprises | Seafood Processing & Frozen Fish Export",
    description: company.description,
    url: SITE_URL,
    locale: "en_US",
    images: [{ url: "/images/brand/logomark-square.png", width: 1024, height: 1024, alt: "United Enterprises logo" }],
  },
  twitter: {
    card: "summary",
    title: "United Enterprises | Seafood Processing & Frozen Fish Export",
    description: company.description,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "United Enterprises",
  },
  formatDetection: {
    telephone: true,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF6F0" },
    { media: "(prefers-color-scheme: dark)", color: "#060F1B" },
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  legalName: company.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/logomark-square.png`,
  description: company.description,
  foundingDate: String(company.founded),
  address: {
    "@type": "PostalAddress",
    streetAddress: company.addresses[0].line1,
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: company.contact.phone,
      email: company.contact.email,
      areaServed: "Worldwide",
    },
  ],
  sameAs: [company.social.linkedin, company.social.facebook, company.social.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <Analytics />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider>
          <SmoothScrollProvider>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <WhatsAppButton />
            <InstallBanner />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
