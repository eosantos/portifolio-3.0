export interface FormData {
  name: string;
  email: string;
  message: string;
  website: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export const initialFormData: FormData = {
  name: '',
  email: '',
  message: '',
  website: ''
};

export function validateForm(
  data: FormData,
  t: (key: string) => string
): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = t('contact.validation.nameRequired');
  } else if (data.name.trim().length < 2) {
    errors.name = t('contact.validation.nameMinLength');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    errors.email = t('contact.validation.emailRequired');
  } else if (!emailRegex.test(data.email) || data.email.length > 254) {
    errors.email = t('contact.validation.emailInvalid');
  }

  if (!data.message.trim()) {
    errors.message = t('contact.validation.messageRequired');
  } else if (data.message.trim().length < 10) {
    errors.message = t('contact.validation.messageMinLength');
  }

  return errors;
}
