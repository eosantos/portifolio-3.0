/** URL pública do site. Troque aqui (ou via NEXT_PUBLIC_SITE_URL) quando houver domínio próprio. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dudev.vercel.app'
).replace(/\/$/, '');

export const SITE_NAME = 'Dudev';
export const SITE_TITLE = 'Dudev – Desenvolvedor Front-end';
export const SITE_DESCRIPTION =
  'Portfólio de Eduardo – Desenvolvedor Front-end focado em performance, acessibilidade e design moderno.';
