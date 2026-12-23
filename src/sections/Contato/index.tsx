'use client';

import Reveal from '@/components/Reveal';
import { useTranslation } from 'react-i18next';
import { ContactForm } from './ContactForm';
import { ContactInfoCard } from './ContactInfoCard';
import { BodyText, Eyebrow, Headline, Section } from './styles';
import { useContactForm } from './useContactForm';

export default function ContatoSection() {
  const { t } = useTranslation();
  const form = useContactForm();

  return (
    <Section id="contato" aria-labelledby="contato-eyebrow">
      <Reveal>
        <Eyebrow id="contato-eyebrow">{t('contact.title')}</Eyebrow>
      </Reveal>

      <Reveal delay={100} y={12}>
        <Headline>{t('contact.headline')}</Headline>
      </Reveal>

      <Reveal delay={200} y={12}>
        <BodyText>{t('contact.body')}</BodyText>
      </Reveal>

      <Reveal delay={300} y={12}>
        <div
          style={{ display: 'grid', gap: '3rem', gridTemplateColumns: '1fr' }}
        >
          <ContactInfoCard />
          <ContactForm {...form} />
        </div>
      </Reveal>
    </Section>
  );
}
