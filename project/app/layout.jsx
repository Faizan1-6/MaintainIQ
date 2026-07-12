import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'AssetFlow — Enterprise Asset Management Platform',
  description: 'Streamline your facility operations with AI-powered asset tracking, predictive maintenance, and real-time issue management.',
  openGraph: {
    title: 'AssetFlow — Enterprise Asset Management',
    description: 'AI-powered asset tracking, predictive maintenance, and real-time issue management.',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
