/**
 * One identity, two modes. The page reads like an evaluation report: `accent` is the
 * "passes / with the skill" green and `fail` the "without" oxide, used only where the two
 * are compared. Text in either color goes through --accent-ink / --fail-ink (AppV3).
 */
export type ThemeName = 'light' | 'dark';

export interface Theme {
  bg: string;
  bg2: string;
  bg3: string;
  fg: string;
  fgMuted: string;
  fgDim: string;
  line: string;
  lineStrong: string;
  mode: ThemeName;
  accent: string;
  fail: string;
}

export const THEMES: Record<ThemeName, Theme> = {
  light: {
    bg: '#f5f7f8', bg2: '#eceff2', bg3: '#e2e6ea',
    fg: '#14181f', fgMuted: '#4b5563', fgDim: '#6b7280',
    line: 'rgba(20,24,31,0.10)', lineStrong: 'rgba(20,24,31,0.22)',
    mode: 'light',
    accent: '#1f7a52', fail: '#b4471b',
  },
  dark: {
    bg: '#12171d', bg2: '#192028', bg3: '#212a33',
    fg: '#e8ecef', fgMuted: '#a3adb8', fgDim: '#7c8794',
    line: 'rgba(232,236,239,0.09)', lineStrong: 'rgba(232,236,239,0.20)',
    mode: 'dark',
    accent: '#4cc38a', fail: '#f08a5d',
  },
};

/** Logo faces, E · B · I, per mode. public/favicon.svg repeats them. */
export const LOGO_COLORS: Record<ThemeName, readonly [e: string, b: string, i: string]> = {
  light: ['#339c6e', '#1f7a52', '#14513b'],
  dark: ['#a5ebc9', '#4cc38a', '#2c9467'],
};

export const FONTS = {
  sans: "'Instrument Sans', system-ui, sans-serif",
  /** Only for data: measured numbers, terminal output, code. */
  data: "'Martian Mono', ui-monospace, monospace",
} as const;

/** The visitor's system preference, used until they pick a mode. */
export function systemTheme(): ThemeName {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
