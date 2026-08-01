const tintColorLight = '#3b82f6';
const tintColorDark = '#60a5fa';

export const Fonts = {
  mono: 'SpaceMono',
  rounded: undefined, // usa la fuente por defecto del sistema
};

export const Colors = {
  light: {
    text: '#0f172a',
    background: '#f8fafc',
    tint: tintColorLight,
    tabIconDefault: '#94a3b8',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#f1f5f9',
    background: '#0f172a',
    tint: tintColorDark,
    tabIconDefault: '#475569',
    tabIconSelected: tintColorDark,
  },
};

// Sistema de diseño para la app de tareas
export const theme = {
  colors: {
    background: '#0f172a',       // Fondo oscuro principal
    surface: '#1e293b',          // Superficie de tarjetas
    primary: '#3b82f6',          // Azul principal
    primaryDark: '#1d4ed8',
    text: '#f1f5f9',             // Texto claro
    textMuted: '#94a3b8',        // Texto secundario
    danger: '#ef4444',
    dangerLight: '#fee2e2',
    border: '#334155',
    white: '#ffffff',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
};
