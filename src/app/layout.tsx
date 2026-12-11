import type { Metadata, Viewport } from "next";
import { ClickTracker } from "@/components/seo/ClickTracker";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { business } from "@/content/site";
import { palette } from "@/lib/brand";
import { isIndexable, metadataBase } from "@/lib/seo";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});


export const metadata: Metadata = {
  metadataBase: metadataBase(),
  title: {
    default: `${business.name} | Hardwood & Laminate Flooring Installation in Los Angeles`,
    template: `%s | ${business.name}`,
  },
  description:
    "Family-owned flooring contractor and showroom in Sun Valley since 1999. Hardwood, laminate, LVP, carpet and tile supply and installation across Los Angeles.",
  applicationName: business.name,
  authors: [{ name: business.name }],
  creator: business.name,
  publisher: business.name,
  category: "Flooring contractor",
  // Search Console / Bing Webmaster verification, set in the hosting environment.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
  // Local signals for the showroom location.
  other: {
    "geo.region": "US-CA",
    "geo.placename": "Sun Valley, Los Angeles",
    ...(business.geo
      ? {
          "geo.position": `${business.geo.latitude};${business.geo.longitude}`,
          ICBM: `${business.geo.latitude}, ${business.geo.longitude}`,
        }
      : {}),
  },
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: palette.navy,
};

/** Google Tag Manager container. Loaded only on the production site (NEXT_PUBLIC_SITE_URL set). */
const GTM_ID = "GTM-PF89DGFP";
const gtmSnippet = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={inter.variable}>
      <head>
        {isIndexable() && <script dangerouslySetInnerHTML={{ __html: gtmSnippet }} />}
      </head>
      <body>
        {isIndexable() && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <ClickTracker />
      </body>
    </html>
  );
}
