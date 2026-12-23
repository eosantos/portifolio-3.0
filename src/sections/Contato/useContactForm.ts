'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  initialFormData,
  validateForm,
  type FormData,
  type FormErrors,
  type FormStatus
} from './form';

export function useContactForm() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage('');

    const validationErrors = validateForm(formData, t);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          website: formData.website
        })
      });

      const result = await response.json();

      if (result.ok) {
        setStatus('success');
        setStatusMessage(t('contact.success'));
        setFormData(initialFormData);
        setErrors({});
      } else if (result.code === 'validation' && result.fields) {
        setStatus('error');
        setErrors(result.fields as FormErrors);
        setStatusMessage(t('contact.error'));
      } else if (result.code === 'rate_limited') {
        setStatus('error');
        setStatusMessage(t('contact.error'));
      } else {
        setStatus('error');
        setStatusMessage(t('contact.error'));
      }
    } catch {
      setStatus('error');
      setStatusMessage(t('contact.error'));
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
    setStatus('idle');
    setStatusMessage('');
  };

  return {
    formData,
    errors,
    status,
    statusMessage,
    handleChange,
    handleSubmit,
    handleReset
  };
}
