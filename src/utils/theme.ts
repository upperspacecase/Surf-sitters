export const colors = {
  primary: '#00A699',       // SurfSit teal (surf-inspired)
  primaryDark: '#008F84',
  primaryLight: '#B2DFDB',
  secondary: '#FF5A5F',     // Coral accent (like Airbnb red but warmer)
  secondaryLight: '#FFE0E0',
  background: '#FFFFFF',
  surface: '#F7F7F7',
  surfaceAlt: '#F0F0F0',
  text: '#222222',
  textSecondary: '#717171',
  textLight: '#B0B0B0',
  border: '#EBEBEB',
  borderDark: '#DDDDDD',
  white: '#FFFFFF',
  black: '#000000',
  star: '#FFB400',
  success: '#00C853',
  warning: '#FF9800',
  error: '#FF3B30',
  overlay: 'rgba(0,0,0,0.4)',
  shadow: 'rgba(0,0,0,0.08)',
  cardShadow: 'rgba(0,0,0,0.12)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: '700' as const, letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.3 },
  h3: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const },
  bodyBold: { fontSize: 15, fontWeight: '600' as const },
  caption: { fontSize: 13, fontWeight: '400' as const },
  captionBold: { fontSize: 13, fontWeight: '600' as const },
  small: { fontSize: 11, fontWeight: '400' as const },
};
