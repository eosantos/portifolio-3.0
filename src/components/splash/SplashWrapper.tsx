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

export default function SplashWrapper({
  children
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Wait for SplashScreen to signal completion via custom event
    const handleSplashComplete = () => {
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
