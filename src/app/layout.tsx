import type { Metadata } from "next";
import { MotionProvider } from "@/components/motion-provider";
import { LoadingScreen } from "@/components/loading-screen";
import { Navbar } from "@/components/navbar";
import "./globals.css";
import "./intro.css";

// Choose the first-visit treatment before the first paint, even on a slow hydration.
const introScript = `
  (() => {
    const key = 'gowri-portfolio-visited';
    try {
      if (sessionStorage.getItem(key) === '1') return;
      sessionStorage.setItem(key, '1');
    } catch { /* The intro still works with storage blocked. */ }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.dataset.portfolioIntro = 'true';
    }
  })();
`;

export const metadata: Metadata = {
  title: "Gowri Shankar M | Engineer · AI/ML Developer",
  description: "Engineering, AI/ML, software and research by Gowri Shankar M. Explore verified projects, experience and research work.",
  applicationName: "Gowri Shankar M Portfolio",
  robots: { index: true, follow: true },
  openGraph: { title: "Gowri Shankar M", description: "Engineer · AI/ML Developer · Research-Driven Innovator", type: "website", locale: "en_IN" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/italiana.woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/inter.woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <MotionProvider>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <LoadingScreen />
          <Navbar />
          <main id="main-content">{children}</main>
        </MotionProvider>
      </body>
    </html>
  );
}
