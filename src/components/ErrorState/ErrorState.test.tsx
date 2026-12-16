import ErrorState from '@/components/ErrorState';
import { LanguageProvider } from '@/providers/LanguageProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { fireEvent, render, screen } from '@testing-library/react';

const renderWithProviders = (component: React.ReactNode) =>
  render(
    <ThemeProvider>
      <LanguageProvider>{component}</LanguageProvider>
    </ThemeProvider>
  );

// No setup global do Vitest, `t(chave)` devolve a própria chave: os testes conferem as chaves.
describe('ErrorState', () => {
  it('mostra a mensagem de página não encontrada com link para o início', () => {
    renderWithProviders(<ErrorState variant="notFound" />);

    expect(
      screen.getByRole('heading', { name: 'notFound.title' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'notFound.home' })).toHaveAttribute(
      'href',
      '/'
    );
  });

  it('mostra o erro inesperado e chama onRetry ao tentar de novo', () => {
    const onRetry = vi.fn();
    renderWithProviders(<ErrorState variant="error" onRetry={onRetry} />);

    expect(
      screen.getByRole('heading', { name: 'errorPage.title' })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'errorPage.retry' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
