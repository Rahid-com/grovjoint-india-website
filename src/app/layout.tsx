import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://grovejointindia.com";
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Grovjoint India Pipe Fittings",
  url: siteUrl,
  logo: `${siteUrl}/images/grovjoint-logo.png`,
  email: "info@grovejointindia.com",
  telephone: "+91-461-2900568",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1st Floor, 4/28 E-2, K.M.A Warehousing Complex, Harbour Bye Pass Road",
    addressLocality: "Tuticorin",
    postalCode: "628006",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Grooved Fittings Manufacturer in India | Grovjoint India",
    template: "%s | Grovjoint India",
  },

  description:
    "Grovjoint India manufactures grooved pipe fittings, couplings and flanges in India for industrial, infrastructure and fire protection piping systems. Explore our ductile iron product range.",

  applicationName: "Grovjoint India",

  authors: [{ name: "Grovjoint India" }],
  creator: "Grovjoint India",
  publisher: "Grovjoint India",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Grooved Fittings Manufacturer in India | Grovjoint India",
    description:
      "Grovjoint India manufactures grooved pipe fittings, couplings and flanges for industrial, infrastructure and fire protection applications.",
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
    title: "Grooved Fittings Manufacturer in India | Grovjoint India",
    description:
      "Manufacturer and supplier of grooved fittings, couplings and flanges in India, with a ductile iron product range.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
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
