/**
 * React Navigation Theme — мувофиқи Navy design system.
 */
import type { Theme } from '@react-navigation/native';

// Рангҳои аслӣ (мувофиқи styles.css аз лоиҳаи веб)
export const colors = {
  background: '#09203E',
  foreground: '#F6F7F8',
  card: '#0D2B53',
  cardForeground: '#F6F7F8',
  primary: '#2375C3',
  primaryGlow: '#2E80C2',
  secondary: '#19467B',
  muted: '#19467B',
  mutedForeground: '#B6C6DB',
  accent: '#1C5592',
  destructive: '#DC2626',
  border: '#3A5A82',
  input: '#2A4A72',
  ring: '#2E80C2',
  white: '#F6F7F8',
} as const;

export const DarkNavTheme: Theme = {
  dark: true,
  colors: {
    primary: colors.primary,
    background: colors.background,
    card: colors.card,
    text: colors.foreground,
    border: colors.border,
    notification: colors.primary,
    primaryForeground: colors.foreground,
  },
};
