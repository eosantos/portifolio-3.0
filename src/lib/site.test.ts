import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { SITE_URL } from '@/lib/site';

describe('SEO', () => {
  it('usa a URL pública do site sem barra no final', () => {
    expect(SITE_URL).not.toMatch(/\/$/);
    expect(SITE_URL).toMatch(/^https?:\/\//);
  });

  it('robots libera o site, bloqueia /api/ e aponta para o sitemap', () => {
    const result = robots();

    expect(result.rules).toEqual({
      userAgent: '*',
      allow: '/',
      disallow: '/api/'
    });
    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it('sitemap lista a página inicial', () => {
    const entries = sitemap();

    expect(entries).toHaveLength(1);
    expect(entries[0].url).toBe(SITE_URL);
  });
});
