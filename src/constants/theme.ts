export const palette = {
  ink: '#1C1A17',
  inkSoft: '#5A544C',
  paper: '#FBF8F3',
  paperDim: '#F1ECE3',
  card: '#FFFFFF',
  line: '#E7DFD2',
  accent: '#C1622E',
  accentSoft: '#F3DFCF',
  success: '#3D7A4D',
  danger: '#B3413A',
  night: '#15130F',
  nightCard: '#211E19',
  nightLine: '#332E26',
};

export const darkPalette = {
  ink: '#F4EFE7',
  inkSoft: '#C7BFB2',
  paper: '#15130F',
  paperDim: '#1B1813',
  card: '#211E19',
  line: '#332E26',
  accent: '#E08A54',
  accentSoft: '#3A2A1E',
  success: '#6FBF83',
  danger: '#E17A72',
  night: '#15130F',
  nightCard: '#211E19',
  nightLine: '#332E26',
};

export type Theme = typeof palette;

export const radii = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const typography = {
  display: { fontSize: 30, fontWeight: '700' as const, letterSpacing: -0.5 },
  title: { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.3 },
  subtitle: { fontSize: 17, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const },
  caption: { fontSize: 13, fontWeight: '500' as const },
  label: { fontSize: 11, fontWeight: '700' as const, letterSpacing: 0.8 },
};
