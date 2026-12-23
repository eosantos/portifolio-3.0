// components/SplashWrapper.tsx
'use client';

import Header from '@/components/Header';
import SplashScreen from '@/components/splash/SplashScreen';
import { useEffect, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

// O conteúdo SEMPRE está no HTML (buscadores e prévias de link o enxergam); só fica invisível
// enquanto a tela de abertura roda. Sem JavaScript, o <noscript> do layout o revela.
const Content = styled.div<{ $ready: boolean }>`
  visibility: ${({ $ready }) => ($ready ? 'visible' : 'hidden')};
  ${({ $ready }) =>
    $ready
      ? css`
          animation: ${fadeIn} 0.6s ease;
        `
      : ''}
`;

// A abertura roda só na primeira visita da sessão: quem navega ou recarrega entra direto.
const SPLASH_SEEN_KEY = 'splash-seen';

export default function SplashWrapper({
  children
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SPLASH_SEEN_KEY) === '1';
    } catch {
      // storage indisponível (modo privado, bloqueio): segue com a abertura normal
    }
    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

    if (alreadySeen || reducedMotion) {
      setIsLoading(false);
      return;
    }

    // Wait for SplashScreen to signal completion via custom event
    const handleSplashComplete = () => {
      try {
        sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
      } catch {
        // sem storage: a abertura simplesmente roda de novo na próxima visita
      }
      setIsLoading(false);
    };

    window.addEventListener('splash-complete', handleSplashComplete);

    // Fallback timeout in case event never fires
    const fallbackTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => {
      window.removeEventListener('splash-complete', handleSplashComplete);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <>
      {isLoading ? <SplashScreen /> : null}
      <Content data-app-content $ready={!isLoading} aria-hidden={isLoading}>
        <Header />
        {children}
      </Content>
    </>
  );
}
