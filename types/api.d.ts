// API Response Types
export interface ApiResponse<T = any> {
  data?: T;
  error?: ApiError;
  success: boolean;
  message?: string;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
}

export interface ApiError {
  code: string | number;
  message: string;
  details?: Record<string, string[]>;
  statusCode?: number;
}

// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string;
  role: 'user' | 'admin';
  preferences?: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  theme?: 'light' | 'dark' | 'system';
  fontSize?: 'sm' | 'md' | 'lg';
  highContrast?: boolean;
  reducedMotion?: boolean;
  language?: string;
  timezone?: string;
  notifications?: {
    email: boolean;
    push: boolean;
    inApp: boolean;
  };
}

// Feature Types
export interface Feature {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  icon: string;
  enabled: boolean;
  priority: number;
  settings: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

// Accessibility Settings
export interface AccessibilitySettings {
  fontSize: number; // 0-200%
  lineHeight: number; // 1-3
  letterSpacing: number; // -0.1 - 0.2em
  wordSpacing: number; // 0-1em
  fontFamily: 'sans' | 'serif' | 'mono' | 'dyslexic';
  colorScheme: 'default' | 'high-contrast' | 'dark' | 'light' | 'sepia';
  highlightLinks: boolean;
  highlightTitles: boolean;
  hideImages: boolean;
  hideBackgroundImages: boolean;
  hideAnimations: boolean;
  hideVideos: boolean;
  hideCursor: boolean;
  cursorSize: 'small' | 'medium' | 'large';
  cursorColor: string;
  readingGuide: boolean;
  readingGuideColor: string;
  readingGuideOpacity: number;
  readingGuideHeight: number;
  readingGuidePosition: 'top' | 'middle' | 'bottom';
  textToSpeech: boolean;
  textToSpeechRate: number; // 0.5-2
  textToSpeechVoice: string;
  textToSpeechHighlight: boolean;
  textToSpeechHighlightColor: string;
  screenReader: boolean;
  keyboardNavigation: boolean;
  focusIndicator: boolean;
  focusIndicatorColor: string;
  focusIndicatorThickness: number;
  focusIndicatorStyle: 'solid' | 'dashed' | 'dotted';
  focusIndicatorOffset: number;
  focusIndicatorRadius: number;
  focusIndicatorOpacity: number;
  focusIndicatorAnimation: 'none' | 'pulse' | 'glow';
  focusIndicatorAnimationDuration: number;
  focusIndicatorAnimationIntensity: number;
  focusIndicatorAnimationColor: string;
  focusIndicatorAnimationOpacity: number;
  focusIndicatorAnimationRadius: number;
  focusIndicatorAnimationThickness: number;
  focusIndicatorAnimationStyle: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffset: number;
  focusIndicatorAnimationIntensityHover: number;
  focusIndicatorAnimationOpacityHover: number;
  focusIndicatorAnimationRadiusHover: number;
  focusIndicatorAnimationThicknessHover: number;
  focusIndicatorAnimationStyleHover: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHover: number;
  focusIndicatorAnimationDurationHover: number;
  focusIndicatorAnimationIntensityActive: number;
  focusIndicatorAnimationOpacityActive: number;
  focusIndicatorAnimationRadiusActive: number;
  focusIndicatorAnimationThicknessActive: number;
  focusIndicatorAnimationStyleActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActive: number;
  focusIndicatorAnimationDurationActive: number;
  focusIndicatorAnimationIntensityFocus: number;
  focusIndicatorAnimationOpacityFocus: number;
  focusIndicatorAnimationRadiusFocus: number;
  focusIndicatorAnimationThicknessFocus: number;
  focusIndicatorAnimationStyleFocus: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocus: number;
  focusIndicatorAnimationDurationFocus: number;
  focusIndicatorAnimationIntensityActiveFocus: number;
  focusIndicatorAnimationOpacityActiveFocus: number;
  focusIndicatorAnimationRadiusActiveFocus: number;
  focusIndicatorAnimationThicknessActiveFocus: number;
  focusIndicatorAnimationStyleActiveFocus: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveFocus: number;
  focusIndicatorAnimationDurationActiveFocus: number;
  focusIndicatorAnimationIntensityHoverFocus: number;
  focusIndicatorAnimationOpacityHoverFocus: number;
  focusIndicatorAnimationRadiusHoverFocus: number;
  focusIndicatorAnimationThicknessHoverFocus: number;
  focusIndicatorAnimationStyleHoverFocus: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverFocus: number;
  focusIndicatorAnimationDurationHoverFocus: number;
  focusIndicatorAnimationIntensityHoverActive: number;
  focusIndicatorAnimationOpacityHoverActive: number;
  focusIndicatorAnimationRadiusHoverActive: number;
  focusIndicatorAnimationThicknessHoverActive: number;
  focusIndicatorAnimationStyleHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverActive: number;
  focusIndicatorAnimationDurationHoverActive: number;
  focusIndicatorAnimationIntensityHoverActiveFocus: number;
  focusIndicatorAnimationOpacityHoverActiveFocus: number;
  focusIndicatorAnimationRadiusHoverActiveFocus: number;
  focusIndicatorAnimationThicknessHoverActiveFocus: number;
  focusIndicatorAnimationStyleHoverActiveFocus: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverActiveFocus: number;
  focusIndicatorAnimationDurationHoverActiveFocus: number;
  focusIndicatorAnimationIntensityActiveHover: number;
  focusIndicatorAnimationOpacityActiveHover: number;
  focusIndicatorAnimationRadiusActiveHover: number;
  focusIndicatorAnimationThicknessActiveHover: number;
  focusIndicatorAnimationStyleActiveHover: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveHover: number;
  focusIndicatorAnimationDurationActiveHover: number;
  focusIndicatorAnimationIntensityActiveHoverFocus: number;
  focusIndicatorAnimationOpacityActiveHoverFocus: number;
  focusIndicatorAnimationRadiusActiveHoverFocus: number;
  focusIndicatorAnimationThicknessActiveHoverFocus: number;
  focusIndicatorAnimationStyleActiveHoverFocus: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveHoverFocus: number;
  focusIndicatorAnimationDurationActiveHoverFocus: number;
  focusIndicatorAnimationIntensityFocusHover: number;
  focusIndicatorAnimationOpacityFocusHover: number;
  focusIndicatorAnimationRadiusFocusHover: number;
  focusIndicatorAnimationThicknessFocusHover: number;
  focusIndicatorAnimationStyleFocusHover: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusHover: number;
  focusIndicatorAnimationDurationFocusHover: number;
  focusIndicatorAnimationIntensityFocusActive: number;
  focusIndicatorAnimationOpacityFocusActive: number;
  focusIndicatorAnimationRadiusFocusActive: number;
  focusIndicatorAnimationThicknessFocusActive: number;
  focusIndicatorAnimationStyleFocusActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusActive: number;
  focusIndicatorAnimationDurationFocusActive: number;
  focusIndicatorAnimationIntensityFocusHoverActive: number;
  focusIndicatorAnimationOpacityFocusHoverActive: number;
  focusIndicatorAnimationRadiusFocusHoverActive: number;
  focusIndicatorAnimationThicknessFocusHoverActive: number;
  focusIndicatorAnimationStyleFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusHoverActive: number;
  focusIndicatorAnimationDurationFocusHoverActive: number;
  focusIndicatorAnimationIntensityHoverFocusActive: number;
  focusIndicatorAnimationOpacityHoverFocusActive: number;
  focusIndicatorAnimationRadiusHoverFocusActive: number;
  focusIndicatorAnimationThicknessHoverFocusActive: number;
  focusIndicatorAnimationStyleHoverFocusActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverFocusActive: number;
  focusIndicatorAnimationDurationHoverFocusActive: number;
  focusIndicatorAnimationIntensityActiveFocusHover: number;
  focusIndicatorAnimationOpacityActiveFocusHover: number;
  focusIndicatorAnimationRadiusActiveFocusHover: number;
  focusIndicatorAnimationThicknessActiveFocusHover: number;
  focusIndicatorAnimationStyleActiveFocusHover: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveFocusHover: number;
  focusIndicatorAnimationDurationActiveFocusHover: number;
  focusIndicatorAnimationIntensityFocusActiveHover: number;
  focusIndicatorAnimationOpacityFocusActiveHover: number;
  focusIndicatorAnimationRadiusFocusActiveHover: number;
  focusIndicatorAnimationThicknessFocusActiveHover: number;
  focusIndicatorAnimationStyleFocusActiveHover: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusActiveHover: number;
  focusIndicatorAnimationDurationFocusActiveHover: number;
  focusIndicatorAnimationIntensityHoverActiveFocusHover: number;
  focusIndicatorAnimationOpacityHoverActiveFocusHover: number;
  focusIndicatorAnimationRadiusHoverActiveFocusHover: number;
  focusIndicatorAnimationThicknessHoverActiveFocusHover: number;
  focusIndicatorAnimationStyleHoverActiveFocusHover: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverActiveFocusHover: number;
  focusIndicatorAnimationDurationHoverActiveFocusHover: number;
  focusIndicatorAnimationIntensityActiveHoverFocusHover: number;
  focusIndicatorAnimationOpacityActiveHoverFocusHover: number;
  focusIndicatorAnimationRadiusActiveHoverFocusHover: number;
  focusIndicatorAnimationThicknessActiveHoverFocusHover: number;
  focusIndicatorAnimationStyleActiveHoverFocusHover: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveHoverFocusHover: number;
  focusIndicatorAnimationDurationActiveHoverFocusHover: number;
  focusIndicatorAnimationIntensityFocusHoverActiveHover: number;
  focusIndicatorAnimationOpacityFocusHoverActiveHover: number;
  focusIndicatorAnimationRadiusFocusHoverActiveHover: number;
  focusIndicatorAnimationThicknessFocusHoverActiveHover: number;
  focusIndicatorAnimationStyleFocusHoverActiveHover: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusHoverActiveHover: number;
  focusIndicatorAnimationDurationFocusHoverActiveHover: number;
  focusIndicatorAnimationIntensityHoverFocusActiveHover: number;
  focusIndicatorAnimationOpacityHoverFocusActiveHover: number;
  focusIndicatorAnimationRadiusHoverFocusActiveHover: number;
  focusIndicatorAnimationThicknessHoverFocusActiveHover: number;
  focusIndicatorAnimationStyleHoverFocusActiveHover: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverFocusActiveHover: number;
  focusIndicatorAnimationDurationHoverFocusActiveHover: number;
  focusIndicatorAnimationIntensityActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityFocusActiveHoverActive: number;
  focusIndicatorAnimationOpacityFocusActiveHoverActive: number;
  focusIndicatorAnimationRadiusFocusActiveHoverActive: number;
  focusIndicatorAnimationThicknessFocusActiveHoverActive: number;
  focusIndicatorAnimationStyleFocusActiveHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusActiveHoverActive: number;
  focusIndicatorAnimationDurationFocusActiveHoverActive: number;
  focusIndicatorAnimationIntensityHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityActiveHoverFocusHoverActive: number;
  focusIndicatorAnimationOpacityActiveHoverFocusHoverActive: number;
  focusIndicatorAnimationRadiusActiveHoverFocusHoverActive: number;
  focusIndicatorAnimationThicknessActiveHoverFocusHoverActive: number;
  focusIndicatorAnimationStyleActiveHoverFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveHoverFocusHoverActive: number;
  focusIndicatorAnimationDurationActiveHoverFocusHoverActive: number;
  focusIndicatorAnimationIntensityFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityHoverFocusActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityHoverFocusActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusHoverFocusActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessHoverFocusActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleHoverFocusActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverFocusActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationHoverFocusActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityFocusActiveHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityFocusActiveHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusFocusActiveHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessFocusActiveHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleFocusActiveHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusActiveHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationFocusActiveHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleHoverActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityActiveHoverFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityActiveHoverFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusActiveHoverFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessActiveHoverFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleActiveHoverFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveHoverFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationActiveHoverFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleFocusHoverActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityHoverFocusActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityHoverFocusActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusHoverFocusActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessHoverFocusActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleHoverFocusActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverFocusActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationHoverFocusActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityFocusActiveHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityFocusActiveHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusFocusActiveHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessFocusActiveHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleFocusActiveHoverActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusActiveHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationFocusActiveHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityActiveHoverFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityActiveHoverFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusActiveHoverFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessActiveHoverFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleActiveHoverFocusHoverActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveHoverFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationActiveHoverFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityHoverFocusActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityHoverFocusActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusHoverFocusActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessHoverFocusActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleHoverFocusActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetHoverFocusActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationHoverFocusActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationIntensityActiveFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationOpacityActiveFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationRadiusActiveFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationThicknessActiveFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationStyleActiveFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: 'solid' | 'dashed' | 'dotted';
  focusIndicatorAnimationOffsetActiveFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
  focusIndicatorAnimationDurationActiveFocusHoverActiveFocusHoverActiveFocusHoverActiveFocusHoverActive: number;
}

// Form Types
export interface FormField<T = any> {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  hidden?: boolean;
  defaultValue?: T;
  options?: SelectOption[];
  validation?: {
    required?: string | boolean;
    min?: number | { value: number; message: string };
    max?: number | { value: number; message: string };
    minLength?: number | { value: number; message: string };
    maxLength?: number | { value: number; message: string };
    pattern?: { value: RegExp; message: string };
    validate?: (value: T) => string | boolean | Promise<string | boolean>;
  };
  helpText?: string;
  className?: string;
  wrapperClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;
  helpTextClassName?: string;
  render?: (props: {
    field: any;
    fieldState: any;
    formState: any;
  }) => React.ReactNode;
}

export interface FormSchema<T = any> {
  fields: FormField<T>[];
  submitButton?: {
    text?: string;
    className?: string;
    loadingText?: string;
  };
  resetButton?: {
    text?: string;
    className?: string;
    show?: boolean;
  };
  onSubmit: (data: T) => void | Promise<void>;
  onError?: (errors: any, e: any) => void;
  className?: string;
  formClassName?: string;
  buttonsClassName?: string;
}
