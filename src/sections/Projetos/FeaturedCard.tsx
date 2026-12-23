import Reveal from '@/components/Reveal';
import { TechTagComponent } from '@/components/TechTag';
import { FaExternalLinkAlt } from 'react-icons/fa';
import {
  ProjectCard,
  CardCover,
  CoverTitle,
  CardTitle,
  CardContent,
  CardMeta,
  CardPeriod,
  CardType,
  CardDescription,
  CardTechStack,
  ViewMoreButton
} from './styles';
import type { FeaturedProject } from './types';
import { getTechIcon } from './icons';
import { CoverArt } from './CoverArt';

export function FeaturedCard({
  project,
  index,
  t,
  onViewMore
}: {
  project: FeaturedProject;
  index: number;
  t: (key: string) => string;
  onViewMore: () => void;
}) {
  return (
    <Reveal key={project.id} delay={index * 80} y={16}>
      <ProjectCard>
        {project.coverArt ? (
          <CoverArt config={project.coverArt} t={t} />
        ) : (
          <CardCover
            $bgColor={project.coverColor}
            $coverImage={project.coverImage}
          >
            <CoverTitle>{t(project.name)}</CoverTitle>
          </CardCover>
        )}
        <CardContent>
          {project.coverArt && project.coverArt.company !== project.name ? (
            <CardTitle>{t(project.name)}</CardTitle>
          ) : null}
          <CardMeta>
            <CardPeriod>
              {t('projects.period')}: {t(project.period)}
            </CardPeriod>
            <CardType>{t('projects.internalProject')}</CardType>
          </CardMeta>
          <CardDescription>{t(project.shortDesc)}</CardDescription>
          <CardTechStack>
            {project.technologies.map((tech) => (
              <TechTagComponent key={tech} icon={getTechIcon(tech)}>
                {tech}
              </TechTagComponent>
            ))}
          </CardTechStack>
          <ViewMoreButton
            type="button"
            onClick={onViewMore}
            aria-label={`${t('projects.viewMore')}: ${t(project.name)}`}
          >
            {t('projects.viewMore')}
            <FaExternalLinkAlt aria-hidden="true" size={14} />
          </ViewMoreButton>
        </CardContent>
      </ProjectCard>
    </Reveal>
  );
}
