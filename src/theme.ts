export const colors = {
  background: '#1A1008',
  backgroundLight: '#2A1D10',
  text: '#FFF5E6',
  textSecondary: '#C4956A',
  amber: '#C4956A',
  glass: 'rgba(255,255,255,0.12)',
  glassBorder: 'rgba(255,255,255,0.18)',
  green: '#4CAF50',
  greenBg: 'rgba(76,175,80,0.20)',
  red: '#E57373',
  redBg: 'rgba(229,115,115,0.20)',
  overlay: 'rgba(26,16,8,0.6)',
  card: 'rgba(255,255,255,0.08)',
};

export const fonts = {
  serif: 'Rhymes',
  regular: 'Switzer-Regular',
  medium: 'Switzer-Medium',
  semibold: 'Switzer-Semibold',
  bold: 'Switzer-Bold',
};

export const typography = {
  heroHeading: {
    fontFamily: fonts.serif,
    fontSize: 32,
    color: colors.text,
  },
  heading: {
    fontFamily: fonts.serif,
    fontSize: 28,
    color: colors.text,
  },
  timer: {
    fontFamily: fonts.serif,
    fontSize: 64,
    color: colors.text,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.text,
  },
  caption: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },
  brand: {
    fontFamily: fonts.serif,
    fontSize: 18,
    letterSpacing: 4,
    color: colors.textSecondary,
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radii = {
  sm: 8,
  md: 16,
  lg: 24,
  full: 9999,
};
