import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';

// Two families only: Inter carries everything readable (display weights for
// headlines), JetBrains Mono carries metadata — dates, indices, stacks.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const description =
  'Software engineer building secure, tested and deployed backend systems, from FastAPI and PostgreSQL to grounded LLM features. Claude Certified Developer. Final-year B.Tech ECE at JIIT Noida.';

export const metadata: Metadata = {
  metadataBase: new URL('https://sanskar-portfolio-ashy.vercel.app'),
  title: 'Sanskar Phougat — Software Engineer',
  description,
  authors: [{ name: 'Sanskar Phougat' }],
  // Next 13.5 reads these from metadata (the separate `viewport` export is 14+)
  themeColor: '#080808',
  colorScheme: 'dark',
  openGraph: {
    type: 'website',
    title: 'Sanskar Phougat — Software Engineer',
    description,
    images: [{ url: '/avatar.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: '/avatar.png' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <a
          href="#main"
          className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-md bg-signal px-4 py-2 text-sm font-semibold text-[#120800] transition-transform focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
