import { FadeWrapper, SplashWrapper } from '@/components/splash';
import PageTransition from '@/components/transition/PageTransition';
import '@/i18n';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/lib/site';
import StyledComponentsRegistry from '@/lib/StyledComponentsRegistry';
import { LanguageProvider } from '@/providers/LanguageProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import type { Metadata } from 'next';
import { Catamaran } from 'next/font/google';
import Script from 'next/script';

// Fonte variável: um único arquivo cobre todos os pesos (antes eram 9 arquivos, um por peso).
const catamaran = Catamaran({
  subsets: ['latin'],
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: 'Eduardo', url: SITE_URL }],
  alternates: { canonical: '/' },
  openGraph: {
    title: SITE_TITLE,
    description:
      'Portfólio de Eduardo com foco em interfaces modernas e performáticas.',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'pt_BR',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: 'Interfaces modernas, acessíveis e performáticas.'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Mesmas cores do tema: evitam o clarão do fundo errado antes do React hidratar. */}
        <style>{`html.light body{background:#f8f8f2;color:#282a36}html.dark body{background:#282a36;color:#f8f8f2}`}</style>
        <noscript>
          <style>{`[data-app-content]{visibility:visible!important}`}</style>
        </noscript>
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            (function () {
              try {
                const storedTheme = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const theme = storedTheme || (prefersDark ? 'dark' : 'light');
                document.documentElement.classList.add(theme);
              } catch (e) {}
            })();
          `}
        </Script>
      </head>
      <body className={catamaran.className}>
        <StyledComponentsRegistry>
          <ThemeProvider>
            <LanguageProvider>
              <SplashWrapper>
                <FadeWrapper>
                  <PageTransition>{children}</PageTransition>
                </FadeWrapper>
              </SplashWrapper>
            </LanguageProvider>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
