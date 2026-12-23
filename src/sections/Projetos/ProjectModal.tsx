import { useEffect, useRef } from 'react';
import { TechTagComponent } from '@/components/TechTag';
import { FaTimes } from 'react-icons/fa';
import { createPortal } from 'react-dom';
import {
  ModalOverlay,
  Modal,
  ModalClose,
  ModalBody,
  ModalLeftColumn,
  ModalRightColumn,
  ModalMedia,
  ModalMediaTitle,
  ModalContent,
  ModalHeader,
  ModalScrollArea,
  ModalTitle,
  ModalPeriod,
  ModalType,
  ModalDescription,
  ModalHighlights,
  ModalHighlightsTitle,
  ModalHighlightsList,
  ModalHighlightItem,
  ModalTechStack
} from './styles';
import type { FeaturedProject } from './types';
import { getTechIcon } from './icons';
import { CoverArt } from './CoverArt';

export function ProjectModal({
  project,
  onClose,
  t
}: {
  project: FeaturedProject | null;
  onClose: () => void;
  t: (key: string) => string;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const isMounted = useRef(false);

  // Only run effect when modal is actually open (project is not null) and component is mounted
  useEffect(() => {
    isMounted.current = true;

    if (!project || !isMounted.current) return;

    previousActiveElement.current = document.activeElement as HTMLElement;
    document.body.style.overflow = 'hidden';
    modalRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const focusableElements =
          modalRef.current?.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
        if (!focusableElements || focusableElements.length === 0) return;
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      if (isMounted.current) {
        document.body.style.overflow = '';
      }
      document.removeEventListener('keydown', handleKeyDown);
      previousActiveElement.current?.focus();
    };
  }, [project, onClose]);

  // Reset scroll position when project changes
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = 0;
    }
  }, [project]);

  if (!project) return null;

  const modalContent = (
    <ModalOverlay
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <Modal ref={modalRef} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <ModalClose onClick={onClose} aria-label={t('projects.close')}>
          <FaTimes aria-hidden="true" size={20} />
        </ModalClose>
        <ModalBody>
          <ModalLeftColumn>
            <ModalMedia $coverImage={project.coverImage}>
              {project.coverArt ? (
                <CoverArt config={project.coverArt} t={t} fill />
              ) : (
                <ModalMediaTitle>{t(project.name)}</ModalMediaTitle>
              )}
            </ModalMedia>
          </ModalLeftColumn>
          <ModalRightColumn>
            <ModalContent>
              <ModalScrollArea ref={scrollAreaRef}>
                <ModalHeader>
                  <ModalTitle id="modal-title">{t(project.name)}</ModalTitle>
                  <ModalPeriod>
                    {t('projects.period')}: {t(project.period)}
                  </ModalPeriod>
                  <ModalType>{t('projects.internalProject')}</ModalType>
                </ModalHeader>
                <ModalDescription>{t(project.fullDesc)}</ModalDescription>
                <ModalHighlights>
                  <ModalHighlightsTitle>
                    {t('projects.highlights')}
                  </ModalHighlightsTitle>
                  <ModalHighlightsList>
                    {project.highlights.map((highlight, index) => (
                      <ModalHighlightItem key={index}>
                        {t(highlight)}
                      </ModalHighlightItem>
                    ))}
                  </ModalHighlightsList>
                </ModalHighlights>
                <ModalHighlightsTitle>
                  {t('projects.technologies')}
                </ModalHighlightsTitle>
                <ModalTechStack>
                  {project.technologies.map((tech) => (
                    <TechTagComponent key={tech} icon={getTechIcon(tech)}>
                      {tech}
                    </TechTagComponent>
                  ))}
                </ModalTechStack>
              </ModalScrollArea>
            </ModalContent>
          </ModalRightColumn>
        </ModalBody>
      </Modal>
    </ModalOverlay>
  );

  return createPortal(modalContent, document.body);
}
