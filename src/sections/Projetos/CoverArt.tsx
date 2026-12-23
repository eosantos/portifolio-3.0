import {
  CoverArtWrap,
  CoverMonogram,
  CoverAccentBar,
  CoverCompany,
  CoverSegment
} from './styles';
import type { CoverArtConfig } from './types';

export function CoverArt({
  config,
  t,
  fill = false
}: {
  config: CoverArtConfig;
  t: (key: string) => string;
  fill?: boolean;
}) {
  return (
    <CoverArtWrap $accent={config.accent} $fill={fill}>
      <CoverMonogram $accent={config.accent} aria-hidden="true">
        {config.monogram}
      </CoverMonogram>
      <CoverAccentBar $accent={config.accent} />
      <CoverCompany>{t(config.company)}</CoverCompany>
      <CoverSegment>{t(config.segment)}</CoverSegment>
    </CoverArtWrap>
  );
}
