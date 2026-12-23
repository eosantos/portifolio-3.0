# Portfólio · Eduardo Oliveira (Dudev)

[![CI](https://github.com/eosantos/portifolio-3.0/actions/workflows/ci.yml/badge.svg)](https://github.com/eosantos/portifolio-3.0/actions/workflows/ci.yml)

Portfólio pessoal de **Eduardo Oliveira**, desenvolvedor front-end. Apresenta quem eu sou, minhas tecnologias, os projetos em que trabalhei e um formulário de contato que envia e-mail de verdade.

**Site no ar:** https://dudev.vercel.app

## Destaques

- **Next.js 16 (App Router) + React 19 + TypeScript**, com o conteúdo renderizado no servidor: buscadores e prévias de link enxergam a página inteira, mesmo com a tela de abertura animada por cima.
- **SEO completo:** metadados e URL canônica, imagem de prévia (Open Graph e Twitter) gerada em código, `robots.txt` e `sitemap.xml`.
- **Páginas de erro próprias:** 404 (`not-found`) e erro inesperado (`error`), nos dois idiomas e nos dois temas.
- **Dois idiomas (pt/en)** com `i18next` e **tema claro/escuro** aplicado antes do React carregar, sem clarão de cor errada.
- **Formulário de contato** com API própria (`/api/contact`), envio via [Resend](https://resend.com), validação e **escape de HTML** no corpo do e-mail.
- **Animações** com Framer Motion e GSAP, respeitando a preferência de "reduzir movimento" do sistema.
- **Qualidade automatizada:** testes com Vitest + Testing Library, ESLint, Prettier, checagem de tipos e **CI no GitHub Actions** a cada push e pull request.

## Tecnologias

| Área      | Ferramentas                                                                 |
| --------- | --------------------------------------------------------------------------- |
| Framework | Next.js 16 (Turbopack), React 19, TypeScript                                |
| Estilos   | styled-components 6 (com renderização no servidor)                          |
| Animação  | Framer Motion, GSAP                                                         |
| Idiomas   | i18next, react-i18next                                                      |
| E-mail    | Resend                                                                      |
| Testes    | Vitest, Testing Library, jsdom (Playwright instalado, ainda sem testes E2E) |
| Qualidade | ESLint 9, Prettier, GitHub Actions                                          |
| Deploy    | Vercel                                                                      |

## Como rodar no seu computador

Pré-requisito: **Node.js 20.9 ou superior** (recomendado o 22). Confira com `node -v`.

1. **Baixe o projeto**

   ```bash
   git clone https://github.com/eosantos/portifolio-3.0.git
   cd portifolio-3.0
   ```

2. **Instale as dependências**

   ```bash
   npm install
   ```

3. **Crie o arquivo de variáveis de ambiente** (necessário só para o formulário de contato enviar e-mail; o resto do site funciona sem ele)

   ```bash
   cp .env.example .env.local
   ```

   Abra o `.env.local` e preencha:

   | Variável             | O que é                                                                                |
   | -------------------- | -------------------------------------------------------------------------------------- |
   | `RESEND_API_KEY`     | Chave da API do Resend. Crie em https://resend.com/api-keys                            |
   | `CONTACT_TO_EMAIL`   | E-mail que recebe as mensagens do formulário                                           |
   | `CONTACT_FROM_EMAIL` | Remetente. Use `onboarding@resend.dev` para testar, ou um domínio verificado no Resend |

   Opcional: `NEXT_PUBLIC_SITE_URL` define o endereço do site para SEO e sitemap (padrão: `https://dudev.vercel.app`).

   > Com `onboarding@resend.dev`, o Resend só entrega para o e-mail da sua própria conta. O arquivo `.env.local` fica fora do Git: **nunca** coloque a chave no código nem faça commit dela.

4. **Inicie o servidor de desenvolvimento**

   ```bash
   npm run dev
   ```

   Abra http://localhost:3000.

### Comandos úteis

| Comando                 | O que faz                                               |
| ----------------------- | ------------------------------------------------------- |
| `npm run dev`           | Servidor de desenvolvimento                             |
| `npm run build`         | Gera a versão de produção                               |
| `npm start`             | Serve a versão de produção (rode `build` antes)         |
| `npm run lint`          | Verifica o código com ESLint                            |
| `npm run typecheck`     | Verifica os tipos do TypeScript                         |
| `npm test`              | Roda todos os testes uma vez                            |
| `npm run test:watch`    | Testes em modo observação                               |
| `npm run test:coverage` | Testes com relatório de cobertura                       |
| `npm run check`         | Lint + tipos + testes (o mesmo que o CI roda)           |
| `npm run test:email`    | Envia um e-mail de teste pelo Resend (usa `.env.local`) |

## Estrutura do projeto

```text
src/
├── app/         # Rotas do Next: layout, página, API, 404, erro, SEO (robots, sitemap, imagem de prévia)
├── sections/    # Seções da página: Home, Manifesto, Sobre, Stacks, Projetos, Contato
├── components/  # Header, Button, FormField, ThemeToggle, abertura (splash), transição, ErrorState...
├── providers/   # Tema (claro/escuro) e idioma
├── hooks/       # useHasMounted, useHeaderScroll, useScrollProgress
├── i18n/        # Configuração e traduções (pt e en)
├── lib/         # Constantes do site e registro do styled-components no servidor
├── styles/      # Tema e helper de media queries
└── utils/       # Funções utilitárias
```

## Decisões técnicas

- **Conteúdo no HTML do servidor.** A tela de abertura não substitui mais a página: o conteúdo sempre está no HTML e fica apenas invisível até a animação terminar. Quem não tem JavaScript vê tudo por causa de um `<noscript>`.
- **Sem erros de hidratação.** Valores que dependem do navegador (tema, largura da tela, preferência de movimento) são lidos só depois que o componente monta, para o servidor e o cliente renderizarem o mesmo HTML.
- **CSS-in-JS no servidor.** Um registro do styled-components (padrão da documentação do Next) injeta os estilos no `<head>`, evitando a página sem estilo por um instante.
- **E-mail seguro.** Todo texto digitado no formulário é escapado antes de entrar no HTML do e-mail, e há testes cobrindo esse caso.

## Testes e CI

Os testes ficam ao lado do código (`*.test.ts` e `*.test.tsx`). A cada push e pull request, o GitHub Actions roda `npm ci`, lint, checagem de tipos, testes e build. Rode `npm run check` antes de abrir um PR para ver o mesmo resultado localmente.

## Deploy

O deploy é automático na [Vercel](https://vercel.com): cada merge na `main` publica em https://dudev.vercel.app. Configure as variáveis `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `CONTACT_FROM_EMAIL` em **Project Settings → Environment Variables**.

## Fluxo de trabalho

Uma branch por melhoria, commits no padrão [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`) e merge na `main` com `--no-ff`, mantendo o histórico legível.

## Contato

- LinkedIn: https://www.linkedin.com/in/eduardo-oliveira-dev/
- GitHub: https://github.com/eosantos
- Currículo: [`public/Curriculo-Eduardo-Oliveira.pdf`](public/Curriculo-Eduardo-Oliveira.pdf)
