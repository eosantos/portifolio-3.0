import {
  SiGraphql,
  SiMaterialdesign,
  SiNextdotjs,
  SiReact,
  SiSass,
  SiStyledcomponents,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiVtex
} from 'react-icons/si';

export const GenericIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <path d="M9 9h6v6H9z" />
  </svg>
);

export const getTechIcon = (techName: string) => {
  const icons: Record<
    string,
    React.ComponentType<{ size?: number; color?: string }>
  > = {
    React: SiReact,
    'Next.js': SiNextdotjs,
    'Next.js (SSR)': SiNextdotjs,
    TypeScript: SiTypescript,
    'React Hooks': SiReact,
    'Styled Components': SiStyledcomponents,
    'REST APIs': SiGraphql,
    VTEX: SiVtex,
    'VTEX IO': SiVtex,
    Sass: SiSass,
    TailwindCSS: SiTailwindcss,
    Vite: SiVite,
    GraphQL: SiGraphql,
    'Material UI': SiMaterialdesign
  };
  return icons[techName] || GenericIcon;
};
