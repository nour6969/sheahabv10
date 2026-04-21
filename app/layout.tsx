import type { Metadata } from 'next';
import { Playfair_Display, Fira_Code } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const fira = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira',
});

export const metadata: Metadata = {
  title: 'Eng. Shehab Elebady | Dark Prestige Math',
  description: 'Portfolio of Eng. Shehab Elebady - Computer Engineer & Mathematics Educator.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${fira.variable} font-sans scroll-smooth`}>
      <body className="bg-black text-slate-200 antialiased selection:bg-amber-900 selection:text-amber-100 min-h-screen overflow-x-hidden cursor-none">
        {children}
      </body>
    </html>
  );
}
