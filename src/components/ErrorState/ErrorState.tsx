'use client';

import { media } from '@/styles/media';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';

const Page = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem 1.5rem;
  text-align: center;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
`;

const Code = styled.p`
  margin: 0;
  font-size: 5rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.purple};

  ${media.greaterThan('md')} {
    font-size: 7rem;
  }
`;

const Title = styled.h1`
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
  outline: none;

  ${media.greaterThan('md')} {
    font-size: 2.25rem;
  }
`;

const Description = styled.p`
  margin: 0;
  max-width: 32rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.comment};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
`;

const actionStyles = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
`;

const PrimaryLink = styled(Link)`
  ${actionStyles}
  background: ${({ theme }) => theme.purple};
  color: ${({ theme }) => theme.background};
  border: 1px solid ${({ theme }) => theme.purple};

  &:hover {
    opacity: 0.9;
  }
`;

const SecondaryButton = styled.button`
  ${actionStyles}
  background: transparent;
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.currentline};

  &:hover {
    border-color: ${({ theme }) => theme.purple};
  }
`;

interface ErrorStateProps {
  /** Define qual conjunto de textos usar: página inexistente ou erro inesperado. */
  variant: 'notFound' | 'error';
  /** Só no estado de erro: tenta renderizar a página de novo. */
  onRetry?: () => void;
}

export default function ErrorState({ variant, onRetry }: ErrorStateProps) {
  const { t } = useTranslation();
  const key = variant === 'notFound' ? 'notFound' : 'errorPage';

  return (
    <Page>
      {variant === 'notFound' ? (
        <Code aria-hidden="true">{t('notFound.code')}</Code>
      ) : null}
      <Title>{t(`${key}.title`)}</Title>
      <Description>{t(`${key}.description`)}</Description>
      <Actions>
        {variant === 'error' && onRetry ? (
          <SecondaryButton type="button" onClick={onRetry}>
            {t('errorPage.retry')}
          </SecondaryButton>
        ) : null}
        <PrimaryLink href="/">{t(`${key}.home`)}</PrimaryLink>
      </Actions>
    </Page>
  );
}
