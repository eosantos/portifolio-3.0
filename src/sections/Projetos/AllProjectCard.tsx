import Reveal from '@/components/Reveal';
import { TechTagComponent } from '@/components/TechTag';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import {
  ProjectCard,
  CardCover,
  CoverTitle,
  CardTitle,
  CardContent,
  CardMeta,
  CardType,
  CardDescription,
  CardTechStack,
  ActionButtonSecondary,
  CardActions,
  CardActionButton
} from './styles';
import type { AllProject } from './types';
import { getTechIcon } from './icons';
import { CoverArt } from './CoverArt';

export function AllProjectCard({
  project,
  index,
  t
}: {
  project: AllProject;
  index: number;
  t: (key: string) => string;
}) {
  const hasLinks = project.link || project.github;

  return (
    <Reveal key={project.id} delay={index * 60} y={12}>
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
            {project.type === 'study' && (
              <CardType>{t('projects.studyProject')}</CardType>
            )}
            {project.type === 'training' && (
              <CardType>{t('projects.trainingProject')}</CardType>
            )}
            {project.type === 'internal' && (
              <CardType>{t('projects.internalProject')}</CardType>
            )}
            {project.type === 'technicalChallenge' && (
              <CardType>{t('projects.technicalChallenge')}</CardType>
            )}
          </CardMeta>
          <CardDescription>{t(project.shortDesc)}</CardDescription>
          <CardTechStack>
            {project.technologies.map((tech) => (
              <TechTagComponent key={tech} icon={getTechIcon(tech)}>
                {tech}
              </TechTagComponent>
            ))}
          </CardTechStack>
          {hasLinks && (
            <CardActions>
              {project.link && (
                <CardActionButton
                  as="a"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('projects.viewProject')}: ${t(project.name)}`}
                >
                  <FaExternalLinkAlt aria-hidden="true" size={14} />
                  {t('projects.viewProject')}
                </CardActionButton>
              )}
              {project.github && (
                <CardActionButton
                  as="a"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('projects.viewRepo')}: ${t(project.name)}`}
                >
                  <FaGithub aria-hidden="true" size={14} />
                  {t('projects.viewRepo')}
                </CardActionButton>
              )}
            </CardActions>
          )}
          {!hasLinks && (
            <CardActions>
              <ActionButtonSecondary>
                {t('projects.internalProject')}
              </ActionButtonSecondary>
            </CardActions>
          )}
        </CardContent>
      </ProjectCard>
    </Reveal>
  );
}
