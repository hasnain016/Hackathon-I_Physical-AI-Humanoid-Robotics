// Theme configuration with color palette
const themeConfig = {
  colors: {
    primary: '#EC4186',      // Pink
    secondary: '#38124A',    // Dark purple
    accent: '#EE544A',       // Red-orange
    background: '#FFFFFF',   // White
    text: {
      primary: '#1F2937',    // Dark gray
      secondary: '#6B7280',  // Medium gray
      inverted: '#FFFFFF',   // White
    },
    border: '#E5E7EB',       // Light gray
    success: '#10B981',      // Green
    warning: '#F59E0B',      // Yellow
    error: '#EF4444',        // Red
  },
  spacing: {
    xs: '0.25rem',    // 4px
    sm: '0.5rem',     // 8px
    md: '1rem',       // 16px
    lg: '1.5rem',     // 24px
    xl: '2rem',       // 32px
    '2xl': '3rem',    // 48px
    '3xl': '4rem',    // 64px
  },
  breakpoints: {
    sm: '640px',      // Small screens
    md: '768px',      // Medium screens
    lg: '1024px',     // Large screens
    xl: '1280px',     // Extra large screens
    '2xl': '1536px',  // 2x extra large screens
  },
  typography: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem',// 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
    '6xl': '3.75rem', // 60px
  },
  borderRadius: {
    none: '0px',
    sm: '0.125rem',   // 2px
    base: '0.25rem',  // 4px
    md: '0.375rem',   // 6px
    lg: '0.5rem',     // 8px
    xl: '0.75rem',    // 12px
    '2xl': '1rem',    // 16px
    '3xl': '1.5rem',  // 24px
    full: '9999px',
  },
};

export default themeConfig;