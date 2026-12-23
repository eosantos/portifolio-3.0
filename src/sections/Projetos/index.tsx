'use client';

import { useState, useCallback } from 'react';
import Reveal from '@/components/Reveal';
import { useTranslation } from 'react-i18next';
import { Section, Eyebrow, SubSectionTitle, ProjectsGrid } from './styles';
import type { FeaturedProject } from './types';
import { allProjects, featuredProjects } from './data';
import { FeaturedCard } from './FeaturedCard';
import { AllProjectCard } from './AllProjectCard';
import { ProjectModal } from './ProjectModal';

export default function ProjetosSection() {
  const { t } = useTranslation();
  const [openModal, setOpenModal] = useState<FeaturedProject | null>(null);

  const handleOpenModal = useCallback((project: FeaturedProject) => {
    setOpenModal(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(null);
  }, []);

  return (
    <Section id="projetos" aria-labelledby="projetos-title">
      <Reveal>
        <Eyebrow id="projetos-title">{t('projects.title')}</Eyebrow>
      </Reveal>

      <Reveal delay={100} y={16}>
        <SubSectionTitle>{t('projects.featured')}</SubSectionTitle>
        <ProjectsGrid>
          {featuredProjects.map((project, index) => (
            <FeaturedCard
              key={project.id}
              project={project}
              index={index}
              t={t}
              onViewMore={() => handleOpenModal(project)}
            />
          ))}
        </ProjectsGrid>
      </Reveal>

      <Reveal delay={200} y={16}>
        <SubSectionTitle>{t('projects.all')}</SubSectionTitle>
        <ProjectsGrid>
          {allProjects.map((project, index) => (
            <AllProjectCard
              key={project.id}
              project={project}
              index={index}
              t={t}
            />
          ))}
        </ProjectsGrid>
      </Reveal>

      <ProjectModal project={openModal} onClose={handleCloseModal} t={t} />
    </Section>
  );
}
