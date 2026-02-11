import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Waldman & Smallwood Law Firm',
  description: 'Experienced legal representation you can trust in Port Arthur, Texas. Waldman & Smallwood Law Firm provides dedicated, personalized legal services with a proven track record of success.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
