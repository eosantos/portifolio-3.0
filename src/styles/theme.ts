// src/styles/theme.ts
export const lightTheme = {
  title: 'light',
  background: '#f8f8f2',
  text: '#282a36',
  currentline: '#44475a',
  selection: '#44475a',
  foreground: '#f8f8f2',
  // Contraste 5.1:1 sobre #f8f8f2 (o #6272a4 original dava 4.4:1, abaixo do mínimo WCAG AA de 4.5:1)
  comment: '#586899',
  cyan: '#8be9fd',
  green: '#50fa7b',
  // Aliases for styled-components compatibility
  can: '#8be9fd',
  geen: '#50fa7b',
  orange: '#ffb86c',
  pink: '#ff79c6',
  purple: '#bd93f9',
  red: '#ff5555',
  yellow: '#f1fa8c'
};

export const darkTheme = {
  title: 'dark',
  background: '#282a36',
  text: '#f8f8f2',
  currentline: '#44475a',
  selection: '#44475a',
  foreground: '#f8f8f2',
  // Contraste 5.2:1 sobre #282a36 (o #6272a4 original dava 3.0:1)
  comment: '#8b9bd0',
  cyan: '#8be9fd',
  green: '#50fa7b',
  // Aliases for styled-components compatibility
  can: '#8be9fd',
  geen: '#50fa7b',
  orange: '#ffb86c',
  pink: '#ff79c6',
  purple: '#bd93f9',
  red: '#ff5555',
  yellow: '#f1fa8c'
};
