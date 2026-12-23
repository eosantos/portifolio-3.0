import { media } from '@/styles/media';
import styled, { keyframes } from 'styled-components';
import type { CoverArtConfig } from './types';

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
  margin: 0 0 3rem;

  ${media.greaterThan('md')} {
    font-size: 1rem;
  }
`;

export const SubSectionTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: ${({ theme }) => theme.text};

  ${media.greaterThan('md')} {
    font-size: 1.5rem;
  }
`;

export const ProjectsGrid = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1.5rem;
  grid-template-columns: 1fr;

  ${media.greaterThan('md')} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${media.greaterThan('lg')} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const ProjectCard = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.background};
  border: 1px solid ${({ theme }) => theme.currentline};
  border-radius: 16px;
  overflow: hidden;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
  max-height: 590px;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.15);
    border-color: ${({ theme }) => theme.purple};
  }

  &:focus-within {
    outline: 2px solid ${({ theme }) => theme.purple};
    outline-offset: 2px;
  }
`;

export const CardCover = styled.div<{
  $bgColor?: string;
  $coverImage?: string;
}>`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  background: ${({ theme, $bgColor }) => $bgColor || theme.currentline};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  min-height: 230px;

  ${({ $coverImage }) =>
    $coverImage &&
    `
      background-image: url(${$coverImage});
      background-size: cover;
      background-position: top;
      background-repeat: no-repeat;
    `}

  /* Overlay sobre a imagem */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.35) 0%,
      rgba(0, 0, 0, 0.65) 100%
    );
    z-index: 1;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    opacity: 0.03;
    pointer-events: none;
    z-index: 2;
  }
`;

export const CoverTitle = styled.span`
  font-size: clamp(1.25rem, 4vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text};
  text-align: center;
  padding: 1rem;
  line-height: 1.2;
  position: relative;
  z-index: 2;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
`;

export const MONO_FONT =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";

// Capa desenhada em código: sempre escura (como um cartão de código), com um brilho
// na cor de destaque do projeto e uma grade discreta. Sem fotos nem logos de terceiros.
export const CoverArtWrap = styled.div<{
  $accent: CoverArtConfig['accent'];
  $fill: boolean;
}>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.35rem;
  overflow: hidden;
  padding: 1.5rem;
  color: #f8f8f2;
  border-bottom: 1px solid ${({ theme }) => theme.currentline};
  background:
    radial-gradient(
      120% 90% at 100% 0%,
      ${({ theme, $accent }) => theme[$accent]}33 0%,
      transparent 60%
    ),
    linear-gradient(135deg, #282a36 0%, #1e1f29 100%);

  ${({ $fill }) =>
    $fill
      ? `
    position: absolute;
    inset: 0;
    border-bottom: 0;
  `
      : `
    width: 100%;
    aspect-ratio: 16 / 9;
    min-height: 190px;
  `}

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(98, 114, 164, 0.18) 1px, transparent 1px),
      linear-gradient(90deg, rgba(98, 114, 164, 0.18) 1px, transparent 1px);
    background-size: 32px 32px;
    mask-image: linear-gradient(180deg, transparent 0%, #000 100%);
    pointer-events: none;
  }
`;

export const CoverMonogram = styled.span<{ $accent: CoverArtConfig['accent'] }>`
  position: absolute;
  top: -0.5rem;
  right: 1rem;
  font-family: ${MONO_FONT};
  font-size: 9rem;
  font-weight: 800;
  line-height: 1;
  color: ${({ theme, $accent }) => theme[$accent]};
  opacity: 0.18;
  user-select: none;
  pointer-events: none;
`;

export const CoverAccentBar = styled.span<{
  $accent: CoverArtConfig['accent'];
}>`
  position: relative;
  width: 2.5rem;
  height: 3px;
  border-radius: 2px;
  background: ${({ theme, $accent }) => theme[$accent]};
`;

export const CoverCompany = styled.span`
  position: relative;
  font-family: ${MONO_FONT};
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.2;
`;

export const CoverSegment = styled.span`
  position: relative;
  font-size: 0.9rem;
  color: rgba(248, 248, 242, 0.72);
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.text};
`;

export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.5rem;
  gap: 1rem;
`;

export const CardMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.comment};
`;

export const CardPeriod = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
`;

export const CardType = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.125rem 0.5rem;
  border: 1px solid ${({ theme }) => theme.currentline};
  border-radius: 999px;
  background: ${({ theme }) => theme.background};
`;

export const CardDescription = styled.p`
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.comment};
  margin: 0;
  flex: 1;
`;

export const CardTechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const ViewMoreButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding: 0.75rem 1.25rem;
  border: 1px solid ${({ theme }) => theme.purple};
  border-radius: 999px;
  background: transparent;
  color: ${({ theme }) => theme.purple};
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.purple};
    color: #fff;
    outline: none;
  }
`;

export const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 65px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 99999;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 1.5rem;
  overflow-y: auto;

  animation: ${fadeIn} 0.2s ease;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Modal = styled.div`
  position: relative;
  width: 100%;
  max-width: 850px;
  max-height: calc(100vh - 140px);
  display: flex;
  flex-direction: column;
  background: #282a36;
  border: 1px solid #44475a;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
  margin: auto;
  animation: ${slideUp} 0.3s ease;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const ModalClose = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid ${({ theme }) => theme.currentline};
  border-radius: 50%;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.purple};
    color: ${({ theme }) => theme.purple};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;

  ${media.greaterThan('md')} {
    flex-direction: row;
  }
`;

export const ModalLeftColumn = styled.div`
  flex: 0 0 100%;
  display: flex;
  flex-direction: column;

  ${media.greaterThan('md')} {
    flex: 0 0 50%;
    min-width: 0;
  }
`;

export const ModalRightColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;

  ${media.lessThan('md')} {
    margin-top: 1.5rem;
  }
`;

export const ModalMedia = styled.div<{ $coverImage?: string }>`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  background: ${({ theme, $coverImage }) =>
    $coverImage ? 'transparent' : theme.currentline};
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  ${media.greaterThan('md')} {
    width: 100%;
    aspect-ratio: auto;
    height: 100%;
    min-height: 400px;
    border-radius: 16px 0 0 16px;
  }

  ${({ $coverImage }) =>
    $coverImage &&
    `
    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image: url(${$coverImage});
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      z-index: 0;
    }
    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0.6) 0%,
        rgba(0, 0, 0, 0.3) 50%,
        rgba(0, 0, 0, 0.7) 100%
      );
      z-index: 1;
    }
  `}
`;

export const ModalMediaTitle = styled.span`
  font-size: clamp(1.25rem, 3vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text};
  text-align: center;
  padding: 1rem;
  line-height: 1.2;
  position: relative;
  z-index: 2;
`;

export const ModalContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;

  ${media.greaterThan('md')} {
    padding: 0;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 0.75rem 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${({ theme }) => theme.currentline};
  margin-bottom: 1rem;
  flex-shrink: 0;
  flex-direction: column;

  ${media.greaterThan('md')} {
    padding-bottom: 1.5rem;
  }
`;

export const ModalScrollArea = styled.div`
  flex: 1 1 auto;
  overflow-y: auto;
  min-height: 0;
  padding: 1.5rem;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.background};
  }

  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.purple};
    border-radius: 4px;
    border: 2px solid ${({ theme }) => theme.background};
  }

  &::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.purple}cc;
  }

  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.purple}
    ${({ theme }) => theme.background};
`;

export const ModalTitle = styled.h2`
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text};
  margin: 0;
  line-height: 1.2;
  margin-top: 25px;

  ${media.greaterThan('md')} {
    flex: 1;
  }
`;

export const ModalPeriod = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.comment};
  white-space: nowrap;
`;

export const ModalType = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.purple};
  padding: 0.25rem 0.75rem;
  border: 1px solid ${({ theme }) => theme.currentline};
  border-radius: 999px;
  background: ${({ theme }) => theme.background};
`;

export const ModalDescription = styled.p`
  font-size: 1rem;
  padding-bottom: 1rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.comment};
  margin: 0;
`;

export const ModalHighlights = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-bottom: 1rem;
`;

export const ModalHighlightsTitle = styled.h4`
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text};
  margin: 0 0 0.5rem;
`;

export const ModalHighlightsList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`;

export const ModalHighlightItem = styled.li`
  position: relative;
  padding-left: 1.25rem;
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.comment};

  &::before {
    content: '—';
    position: absolute;
    left: 0;
    color: ${({ theme }) => theme.purple};
  }
`;

export const ModalTechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const ActionButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem;
  border: 1px solid ${({ theme }) => theme.purple};
  border-radius: 999px;
  background: ${({ theme }) => theme.purple};
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-decoration: none;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    background: transparent;
    color: ${({ theme }) => theme.purple};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.purple};
    outline-offset: 2px;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

export const ActionButtonSecondary = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  border: 1px solid ${({ theme }) => theme.currentline};
  border-radius: 999px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.comment};
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: default;
`;

export const CardActions = styled.div`
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
  margin-top: 0.5rem;

  ${media.greaterThan('md')} {
    justify-content: stretch;
  }

  ${media.lessThan('md')} {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const CardActionButton = styled(ActionButton)`
  flex: 1 1 0;
  justify-content: center;
  min-width: 0;

  ${media.lessThan('md')} {
    width: 100%;
  }
`;
