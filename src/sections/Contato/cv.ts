export const cvPtFile = '/Curriculo-Eduardo-Oliveira.pdf';

export function getCvLabel(
  i18nLanguage: string,
  t: (key: string) => string
): string {
  return i18nLanguage === 'pt'
    ? t('contact.cv.downloadPt')
    : t('contact.cv.downloadEn');
}
