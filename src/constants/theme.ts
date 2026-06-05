// Recalculated Low-Fatigue Dark Mode Tokens for Language Learning App
export const COLORS = {
  // Main background (low eye strain, deep charcoal instead of neon green-black)
  background: '#121212',
  
  // Surfaces & Containers
  surface: '#1c1c1e',               // Base surface card background
  surfaceContainer: '#242426',       // Main card container
  surfaceContainerLow: '#151517',    // Lower elevation elements
  surfaceContainerHigh: '#2c2c2e',   // Tappable active lists / buttons
  surfaceContainerHighest: '#3a3a3c',// Header panels / dividers

  // Accent & Action Colors
  primary: '#60a5fa',                // Accessible soft sky blue
  primaryContainer: '#2563eb',       // Blue button base
  onPrimary: '#ffffff',
  onPrimaryContainer: '#dbeafe',     // Light blue text on dark blue container

  // Secondary Accents (Recordings, Haptic warnings)
  secondary: '#f97316',              // Soft amber orange
  secondaryContainer: '#d97706',     // Amber/orange button base
  onSecondary: '#ffffff',
  onSecondaryContainer: '#fef3c7',

  // Tertiary Accents (Success states, Pronunciation verification metrics)
  tertiary: '#84cc16',               // Accessible bright lime green (was neon yellow-green)
  tertiaryContainer: '#0369a1',      // Softer sky-blue/teal container
  onTertiary: '#1a3000',
  onTertiaryContainer: '#e0f2fe',

  // State colors
  error: '#f87171',                  // Pastel red
  errorContainer: '#991b1b',         // Deep red background
  onError: '#ffffff',
  
  // Neutral Typography / Borders
  onBackground: '#e2e8f0',           // Softer slate-white (highly readable)
  onSurface: '#e2e8f0',
  onSurfaceVariant: '#94a3b8',        // Softer grey text
  outline: '#334155',                // Slate border
  outlineVariant: '#475569',         // Accent border
  
  // Visual FX
  neonShadow: 'rgba(96, 165, 250, 0.25)', // Soft blue glow
  pulseRing: 'rgba(249, 115, 22, 0.4)',   // Softer orange pulse glow
};

export const SPACING = {
  xs: 4,
  base: 8,
  sm: 12,
  marginMobile: 16,
  gutter: 24,
  md: 24,
  marginDesktop: 40,
  lg: 48,
  xl: 80,
};

export const BORDER_RADIUS = {
  default: 4,
  lg: 8,
  xl: 12,
  full: 9999,
};

export const TYPOGRAPHY = {
  fontFamilies: {
    headline: 'Sora_700Bold',
    body: 'AtkinsonHyperlegible_400Regular',
    bodyBold: 'AtkinsonHyperlegible_700Bold',
    label: 'JetBrainsMono_500Medium',
  },
  sizes: {
    displayLg: {
      fontSize: 48,
      lineHeight: 56,
      letterSpacing: -0.96, // -0.02em
    },
    headlineXl: {
      fontSize: 48,
      lineHeight: 56,
      letterSpacing: -0.96, // -0.02em
    },
    headlineLg: {
      fontSize: 36,
      lineHeight: 44,
      letterSpacing: -0.36, // -0.01em
    },
    headlineLgMobile: {
      fontSize: 30,
      lineHeight: 38,
    },
    bodyXl: {
      fontSize: 22,
      lineHeight: 32,
    },
    bodyLg: {
      fontSize: 20,
      lineHeight: 30,
    },
    bodyMd: {
      fontSize: 18,
      lineHeight: 28,
    },
    labelMd: {
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0.7, // 0.05em
    },
    labelSm: {
      fontSize: 12,
      lineHeight: 16,
    },
  },
};

export const SHADOWS = {
  premium: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  tactilePrimary: {
    shadowColor: '#1d4ed8', // Darker blue for tactile feedback bottom shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  tactileSecondary: {
    shadowColor: '#b45309', // Darker orange
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
};

export default {
  colors: COLORS,
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  typography: TYPOGRAPHY,
  shadows: SHADOWS,
};
