import { useWindowDimensions } from 'react-native';

export const COLORS = {
  primaryBg: '#5D50C6',       // Vibrant purple brand color
  darkPurpleBtn: '#272061',   // Dark purple/navy capsule buttons
  inactiveCard: '#4B3FA8',    // Slightly darker purple for unselected cards
  activeBorder: '#FFFFFF',    // Bright white border for selected cards
  white: '#FFFFFF',
  black: '#000000',
  shadowColor: '#1a1040',
  
  // Custom colors for ZeeZee and Guffy cards
  zeezeeBg: '#FF6F91',        // ZeeZee Pink background
  guffyBg: '#FFB300',         // Guffy Orange/yellow background
  
  // Alert / Comparison colors
  successGreen: '#32D74B',    // Green for ticks
  errorRed: '#FF3B30',        // Red for crosses
  yellowFormula: '#FFEB3B',   // Yellow for math equation
  
  // Landing screen custom palette
  accentPink: '#FF8FA3',
  accentOrange: '#FF9F43',
  cardBgLight: 'rgba(255, 255, 255, 0.15)',
  cardBgDark: 'rgba(39, 32, 97, 0.6)',
  textSecondary: '#D8D4F6',
};

export const useResponsive = () => {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const minDim = Math.min(width, height);
  const isTablet = minDim >= 600;

  // Responsive scale factor
  const scale = isTablet ? 1.3 : 1.0;
  
  return {
    width,
    height,
    isLandscape,
    isTablet,
    scale,
    // Spacing
    padding: isTablet ? 32 : 20,
    margin: isTablet ? 24 : 16,
    borderRadius: isTablet ? 24 : 16,
    
    // Font sizes
    titleSize: isTablet ? 36 : 28,
    subtitleSize: isTablet ? 20 : 15,
    bodySize: isTablet ? 18 : 14,
    buttonTextSize: isTablet ? 19 : 16,
    mathTextSize: isTablet ? 60 : 40,
  };
};
export type ColorsType = typeof COLORS;
