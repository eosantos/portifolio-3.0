import { act, render, screen } from '@testing-library/react';
import { ThemeProvider } from '@/providers/ThemeProvider';
import SplashWrapper from './SplashWrapper';

vi.mock('@/components/Header', () => ({
  default: () => <header data-testid="header" />
}));

const renderWrapper = () =>
  render(
    <ThemeProvider>
      <SplashWrapper>
        <p>Conteúdo do portfólio</p>
      </SplashWrapper>
    </ThemeProvider>
  );

describe('SplashWrapper', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('mantém o conteúdo no DOM enquanto a abertura roda (necessário para SEO)', () => {
    renderWrapper();

    const content = screen.getByText('Conteúdo do portfólio');
    expect(content).toBeInTheDocument();
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(content.closest('[data-app-content]')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });

  it('revela o conteúdo quando a abertura termina', () => {
    // O vitest.setup.tsx troca window.dispatchEvent por um mock que ignora 'splash-complete'.
    // Por isso capturamos o listener registrado pelo componente e o chamamos direto.
    const addSpy = vi.spyOn(window, 'addEventListener');
    renderWrapper();

    const call = addSpy.mock.calls.find(([type]) => type === 'splash-complete');
    expect(call).toBeDefined();
    const handler = call![1] as () => void;

    act(() => {
      handler();
    });
    addSpy.mockRestore();

    expect(
      screen.getByText('Conteúdo do portfólio').closest('[data-app-content]')
    ).toHaveAttribute('aria-hidden', 'false');
  });

  it('revela o conteúdo pelo tempo limite se o evento nunca chegar', () => {
    vi.useFakeTimers();
    renderWrapper();

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(
      screen.getByText('Conteúdo do portfólio').closest('[data-app-content]')
    ).toHaveAttribute('aria-hidden', 'false');
  });

  it('registra a abertura como vista ao terminar', () => {
    const addSpy = vi.spyOn(window, 'addEventListener');
    renderWrapper();
    const call = addSpy.mock.calls.find(([type]) => type === 'splash-complete');
    const handler = call![1] as () => void;

    act(() => {
      handler();
    });
    addSpy.mockRestore();

    expect(sessionStorage.getItem('splash-seen')).toBe('1');
  });

  it('pula a abertura se já foi vista na sessão', () => {
    sessionStorage.setItem('splash-seen', '1');
    renderWrapper();

    expect(
      screen.getByText('Conteúdo do portfólio').closest('[data-app-content]')
    ).toHaveAttribute('aria-hidden', 'false');
    expect(screen.queryByTestId('splash-container')).not.toBeInTheDocument();
  });
});
