import type { Metadata } from 'next';
import { EB_Garamond, Inter } from 'next/font/google';
import './globals.css';

const display = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-display'
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body'
});

export const metadata: Metadata = {
  title: 'Bhagavad Gita — Krishna & Arjuna',
  description:
    'An immersive web narrative of Krishna guiding Arjuna on the battlefield of Kurukshetra, rendered with interactive visuals and Sanskrit verses.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
