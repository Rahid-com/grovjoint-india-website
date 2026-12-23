import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Grooved Pipe Fittings',
  description:
    'Explore Grovjoint India grooved pipe fittings, grooved couplings, grooved flanges, elbows, tees, reducers and end caps for industrial piping systems.',
  alternates: { canonical: 'https://grovejointindia.com/products' },
};

export default function ProductsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
