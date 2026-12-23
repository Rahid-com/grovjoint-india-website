import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://grovejointindia.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Grovjoint India | Ductile Iron Grooved Pipe Fittings Manufacturer",
    template: "%s | Grovjoint India",
  },

  description:
    "Grovjoint India manufactures and supplies ductile iron grooved pipe fittings, couplings, flanged fittings and flanges for industrial, infrastructure and fire protection piping systems.",

  applicationName: "Grovjoint India",

  keywords: [
    "Grovjoint India",
    "ductile iron pipe fittings manufacturer",
    "grooved pipe fittings manufacturer",
    "ductile iron couplings",
    "grooved fittings supplier India",
    "grooved flanges",
    "flanged pipe fittings",
    "DI pipe fittings exporter",
    "fire protection pipe fittings",
  ],

  authors: [{ name: "Grovjoint India" }],
  creator: "Grovjoint India",
  publisher: "Grovjoint India",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Grovjoint India | Ductile Iron Grooved Pipe Fittings",
    description:
      "Explore Grovjoint India's range of ductile iron grooved fittings, couplings and flanges.",
    url: siteUrl,
    siteName: "Grovjoint India",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/grovjoint-logo.png",
        alt: "Grovjoint India Pipe Fittings",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Grovjoint India | Ductile Iron Grooved Pipe Fittings",
    description:
      "Manufacturer and supplier of ductile iron grooved fittings, couplings and flanges.",
    images: ["/images/grovjoint-logo.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: "/images/grovjoint-logo.png",
    shortcut: "/images/grovjoint-logo.png",
    apple: "/images/grovjoint-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          id="google-tag"
          src="https://www.googletagmanager.com/gtm.js?id=G-D84JWYSXJ3"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
