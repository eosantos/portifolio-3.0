'use client';

import { Button } from '@/components/Button';
import { TextArea, TextInput } from '@/components/FormField';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ErrorIcon, SuccessIcon } from './icons';
import type { FormData, FormErrors, FormStatus } from './form';
import { Form, FormActions, FormCard, StatusMessage } from './styles';

interface ContactFormProps {
  formData: FormData;
  errors: FormErrors;
  status: FormStatus;
  statusMessage: string;
  handleChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  handleSubmit: (e: FormEvent) => void;
  handleReset: () => void;
}

export function ContactForm({
  formData,
  errors,
  status,
  statusMessage,
  handleChange,
  handleSubmit,
  handleReset
}: ContactFormProps) {
  const { t } = useTranslation();

  // Lido após montar para o HTML do servidor e a primeira renderização serem idênticos.
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 480);
  }, []);

  return (
    <FormCard>
      <Form onSubmit={handleSubmit} noValidate>
        {statusMessage && (
          <StatusMessage
            $type={status === 'success' ? 'success' : 'error'}
            role="status"
            aria-live="polite"
          >
            {status === 'success' ? <SuccessIcon /> : <ErrorIcon />}
            {statusMessage}
          </StatusMessage>
        )}

        <TextInput
          id="name"
          name="name"
          type="text"
          label={t('contact.fields.name')}
          placeholder={t('contact.placeholders.name')}
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          disabled={status === 'submitting'}
          required
          autoComplete="name"
        />

        <TextInput
          id="email"
          name="email"
          type="email"
          label={t('contact.fields.email')}
          placeholder={t('contact.placeholders.email')}
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          disabled={status === 'submitting'}
          required
          autoComplete="email"
        />

        <TextArea
          id="message"
          name="message"
          label={t('contact.fields.message')}
          placeholder={t('contact.placeholders.message')}
          value={formData.message}
          onChange={handleChange}
          error={errors.message}
          disabled={status === 'submitting'}
          required
          rows={5}
        />

        <input
          type="hidden"
          name="website"
          value={formData.website}
          onChange={handleChange}
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
          style={{ display: 'none' }}
        />

        <FormActions>
          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={status === 'submitting'}
            fullWidth={isMobile}
          >
            {status === 'submitting' ? t('contact.sending') : t('contact.send')}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={handleReset}
            disabled={status === 'submitting'}
            fullWidth={isMobile}
          >
            {t('contact.reset')}
          </Button>
        </FormActions>
      </Form>
    </FormCard>
  );
}
