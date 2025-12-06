import 'styled-components';

// Extend styled-components default theme
declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      // Brand Colors
      primary: string;
      primaryLight: string;
      primaryDark: string;
      secondary: string;
      secondaryLight: string;
      secondaryDark: string;
      
      // Status Colors
      success: string;
      info: string;
      warning: string;
      danger: string;
      
      // Grayscale
      white: string;
      gray100: string;
      gray200: string;
      gray300: string;
      gray400: string;
      gray500: string;
      gray600: string;
      gray700: string;
      gray800: string;
      gray900: string;
      black: string;
      
      // Backgrounds
      background: string;
      surface: string;
      surfaceElevated: string;
      
      // Text
      text: string;
      textSecondary: string;
      textTertiary: string;
      textInverted: string;
      
      // Borders
      border: string;
      borderLight: string;
      borderDark: string;
      
      // Focus
      focusRing: string;
      focusRingOffset: string;
      
      // Buttons
      buttonPrimary: string;
      buttonPrimaryHover: string;
      buttonPrimaryActive: string;
      buttonPrimaryText: string;
      
      buttonSecondary: string;
      buttonSecondaryHover: string;
      buttonSecondaryActive: string;
      buttonSecondaryText: string;
      
      // Links
      link: string;
      linkHover: string;
      linkVisited: string;
      
      // Accessibility
      focus: string;
      focusVisible: string;
      
      // Form Elements
      inputBackground: string;
      inputBorder: string;
      inputFocus: string;
      inputPlaceholder: string;
      inputDisabled: string;
      
      // Alerts
      alertSuccess: string;
      alertInfo: string;
      alertWarning: string;
      alertError: string;
    };
    
    fonts: {
      sans: string;
      serif: string;
      mono: string;
      heading: string;
      body: string;
    };
    
    fontSizes: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
      '4xl': string;
      '5xl': string;
      '6xl': string;
    };
    
    fontWeights: {
      light: number;
      normal: number;
      medium: number;
      semibold: number;
      bold: number;
      extrabold: number;
      black: number;
    };
    
    lineHeights: {
      none: number;
      tight: number;
      snug: number;
      normal: number;
      relaxed: number;
      loose: number;
    };
    
    letterSpacings: {
      tighter: string;
      tight: string;
      normal: string;
      wide: string;
      wider: string;
      widest: string;
    };
    
    breakpoints: {
      sm: string;
      md: string;
      lg: string;
      xl: string;
      '2xl': string;
    };
    
    spacing: {
      0: string;
      1: string;
      2: string;
      3: string;
      4: string;
      5: string;
      6: string;
      8: string;
      10: string;
      12: string;
      16: string;
      20: string;
      24: string;
      32: string;
      40: string;
      48: string;
      56: string;
      64: string;
    };
    
    borderRadius: {
      none: string;
      sm: string;
      DEFAULT: string;
      md: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
      full: string;
    };
    
    boxShadow: {
      sm: string;
      DEFAULT: string;
      md: string;
      lg: string;
      xl: string;
      '2xl': string;
      inner: string;
      none: string;
    };
    
    zIndex: {
      auto: string;
      0: string;
      10: string;
      20: string;
      30: string;
      40: string;
      50: string;
    };
    
    transitions: {
      duration: {
        fastest: string;
        faster: string;
        fast: string;
        normal: string;
        slow: string;
        slower: string;
        slowest: string;
      };
      easing: {
        easeInOut: string;
        easeOut: string;
        easeIn: string;
        sharp: string;
      };
    };
    
    // Accessibility
    a11y: {
      outline: string;
      outlineOffset: string;
      focusVisible: string;
      reducedMotion: {
        'no-preference': string;
        reduce: string;
      };
      prefersColorScheme: {
        light: string;
        dark: string;
      };
    };
    
    // Layout
    container: {
      center: boolean;
      padding: string | { [key: string]: string };
      screens: {
        sm: string;
        md: string;
        lg: string;
        xl: string;
        '2xl'?: string;
      };
    };
    
    // Custom theme extensions can be added here
    // Example:
    // customProperty: {
    //   key: value;
    // };
  }
}

// This file is a module, so we need to export something
export {};
