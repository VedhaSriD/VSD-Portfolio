import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title:       'Vedha Sri Dumpati — Portfolio',
  description: 'Full Stack Developer & CSE Student at Woxsen University. Building intelligent systems, ML pipelines, and engineering-grade web applications.',
  keywords:    ['Vedha Sri Dumpati', 'VedhaSriD', 'Full Stack Developer', 'Woxsen University', 'CSE Student', 'Portfolio'],
  authors:     [{ name: 'Vedha Sri Dumpati', url: 'https://github.com/VedhaSriD' }],
  openGraph: {
    type:     'website',
    title:    'Vedha Sri Dumpati — Portfolio',
    description: 'Full Stack Developer & CSE Student. Intelligent systems, ML pipelines, engineering-grade web apps.',
    siteName: 'VSD Portfolio',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width:        'device-width',
  initialScale: 1,
  themeColor:   '#08080F',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ background: '#08080F' }}>
        {children}
      </body>
    </html>
  );
}
