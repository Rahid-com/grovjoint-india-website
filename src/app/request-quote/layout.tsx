import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Request a Quote for Grooved Fittings',
  description:
    'Request pricing and product information for Grovjoint India grooved pipe fittings, couplings and flanges.',
  alternates: { canonical: 'https://grovejointindia.com/request-quote' },
};

export default function RequestQuoteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
