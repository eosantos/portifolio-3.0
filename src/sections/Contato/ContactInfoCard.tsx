'use client';

import { ContactLink } from '@/components/ContactLink';
import { useTranslation } from 'react-i18next';
import { FiDownload } from 'react-icons/fi';
import { cvPtFile, getCvLabel } from './cv';
import {
  AvailabilityBadge,
  ContactLinks,
  CVDownloadButton,
  InfoCard,
  StatusDot
} from './styles';

export function ContactInfoCard() {
  const { t, i18n } = useTranslation();

  return (
    <InfoCard>
      <AvailabilityBadge>
        <StatusDot aria-hidden="true" />
        {t('contact.availabilityBadge')}
      </AvailabilityBadge>

      <ContactLinks>
        <ContactLink
          type="email"
          href="mailto:eos.eduardooliveira@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          eos.eduardooliveira@gmail.com
        </ContactLink>
        <ContactLink
          type="github"
          href="https://github.com/eosantos"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/eosantos
        </ContactLink>
        <ContactLink
          type="linkedin"
          href="https://www.linkedin.com/in/eduardo-oliveira-dev/"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.linkedin.com/in/eduardo-oliveira-dev
        </ContactLink>
      </ContactLinks>

      <CVDownloadButton
        href={cvPtFile}
        download
        target="_blank"
        rel="noopener noreferrer"
      >
        <FiDownload size={18} aria-hidden="true" />
        {getCvLabel(i18n.language, t)}
      </CVDownloadButton>
    </InfoCard>
  );
}
