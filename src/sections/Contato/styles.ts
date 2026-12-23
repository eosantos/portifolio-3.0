import { media } from '@/styles/media';
import styled from 'styled-components';

export const Section = styled.section`
  position: relative;
  z-index: 5;
  max-width: 1280px;
  margin: 0 auto;
  padding: 5rem 2rem;

  ${media.greaterThan('md')} {
    padding: 7rem 4rem;
  }
`;

export const Eyebrow = styled.p`
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.purple};
  margin: 0 0 1.5rem;

  ${media.greaterThan('md')} {
    font-size: 1rem;
  }
`;

export const Headline = styled.h2`
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text};
  margin: 0 0 1rem;

  ${media.greaterThan('md')} {
    font-size: clamp(2rem, 4vw, 3rem);
  }
`;

export const BodyText = styled.p`
  font-size: 1.125rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.comment};
  margin: 0 0 2rem;
  max-width: 60ch;

  ${media.greaterThan('md')} {
    font-size: 1.25rem;
  }
`;

export const InfoCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const AvailabilityBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.5rem 1rem;
  border: 1px solid ${({ theme }) => theme.currentline};
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  max-width: 100%;
  align-self: flex-start;

  ${media.lessThan('md')} {
    white-space: normal;
    line-height: 1.5;
    border-radius: 16px;
  }
`;

export const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme }) => theme.purple};
  flex-shrink: 0;
  animation: pulse 2.4s ease-in-out infinite;

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
      box-shadow: 0 0 0 0 ${({ theme }) => theme.purple}66;
    }
    50% {
      opacity: 0.7;
      box-shadow: 0 0 0 6px transparent;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const ContactLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 0.5rem;
`;

export const CVDownloadButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  border: 1px solid ${({ theme }) => theme.purple};
  border-radius: 999px;
  background: ${({ theme }) => theme.purple};
  color: #fff;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    background: transparent;
    color: ${({ theme }) => theme.purple};
    transform: translateY(-2px);
    box-shadow: 0 8px 24px ${({ theme }) => theme.purple}33;
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.purple};
    outline-offset: 3px;
  }

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    transition: transform 0.2s ease;
  }

  &:hover svg {
    transform: translateY(2px);
  }

  ${media.lessThan('sm')} {
    width: 100%;
    justify-content: center;
  }
`;

export const FormCard = styled.div`
  background: ${({ theme }) => theme.background};
  border: 1px solid ${({ theme }) => theme.currentline};
  border-radius: 16px;
  padding: 2rem;

  ${media.lessThan('md')} {
    padding: 1.5rem;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const FormActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 0.5rem;

  ${media.lessThan('sm')} {
    flex-direction: column;
  }

  ${media.lessThan('sm')} > * {
    width: 100%;
  }
`;

export const StatusMessage = styled.div<{ $type: 'success' | 'error' }>`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-radius: 12px;
  font-size: 0.9375rem;
  line-height: 1.5;
  background: ${({ theme, $type }) =>
    $type === 'success' ? `${theme.green}1a` : `${theme.red}1a`};
  color: ${({ theme, $type }) =>
    $type === 'success' ? theme.green : theme.red};
  border: 1px solid
    ${({ theme, $type }) =>
      $type === 'success' ? `${theme.green}33` : `${theme.red}33`};

  svg {
    flex-shrink: 0;
    margin-top: 0.125rem;
  }
`;
