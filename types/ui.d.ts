import React from 'react';

// Common props for all UI components
export interface UIComponentProps extends React.HTMLAttributes<HTMLElement> {
  /** Additional CSS class name */
  className?: string;
  
  /** Inline styles */
  style?: React.CSSProperties;
  
  /** Unique identifier for testing */
  testId?: string;
  
  /** ARIA attributes for accessibility */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-hidden'?: boolean | 'false' | 'true';
  'aria-live'?: 'off' | 'assertive' | 'polite';
  role?: string;
  
  /** Tab index for keyboard navigation */
  tabIndex?: number;
  
  /** Enable/disable the component */
  disabled?: boolean;
  
  /** Loading state */
  isLoading?: boolean;
  
  /** Error state */
  error?: string | boolean;
  
  /** Size variants */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Visual variants */
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
  
  /** Full width */
  fullWidth?: boolean;
  
  /** Rounded corners */
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full' | boolean;
  
  /** Shadow depth */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'inner' | boolean;
  
  /** Border style */
  border?: 'none' | 'default' | 'dashed' | 'dotted' | 'double' | 'hidden';
  
  /** Animation effects */
  animate?: 'none' | 'pulse' | 'bounce' | 'spin' | 'ping' | 'fade' | 'slide' | 'zoom';
  
  /** Animation duration in milliseconds */
  duration?: number;
  
  /** Animation delay in milliseconds */
  delay?: number;
  
  /** Animation easing function */
  easing?: string;
  
  /** Animation state */
  isAnimating?: boolean;
  
  /** Animation on mount */
  animateOnMount?: boolean;
  
  /** Animation on hover */
  animateOnHover?: boolean;
  
  /** Animation on focus */
  animateOnFocus?: boolean;
  
  /** Animation on click */
  animateOnClick?: boolean;
  
  /** Animation on scroll */
  animateOnScroll?: boolean;
  
  /** Animation threshold */
  threshold?: number | number[];
  
  /** Animation root margin */
  rootMargin?: string;
  
  /** Animation root element */
  root?: Element | Document | null;
  
  /** Animate only once */
  once?: boolean;
}

// Button component props
export interface ButtonProps extends UIComponentProps, React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Show loading state */
  loading?: boolean;
  
  /** Loading text */
  loadingText?: string;
  
  /** Left icon */
  leftIcon?: React.ReactNode;
  
  /** Right icon */
  rightIcon?: React.ReactNode;
  
  /** Icon button */
  isIconButton?: boolean;
  
  /** Full width */
  isFullWidth?: boolean;
  
  /** Disabled state */
  isDisabled?: boolean;
  
  /** Loading state */
  isLoading?: boolean;
  
  /** Active state */
  isActive?: boolean;
  
  /** As React Router Link */
  as?: React.ElementType;
  
  /** Href for links */
  href?: string;
  
  /** Next.js Link component props */
  nextLinkProps?: any;
  
  /** Target for links */
  target?: string;
  
  /** Rel for links */
  rel?: string;
  
  /** Download for links */
  download?: string | boolean;
  
  /** On click handler */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

// Input component props
export interface InputProps extends UIComponentProps, React.InputHTMLAttributes<HTMLInputElement> {
  /** Input type */
  type?: string;
  
  /** Input name */
  name: string;
  
  /** Input value */
  value?: string | number;
  
  /** Default value */
  defaultValue?: string | number;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Readonly state */
  readOnly?: boolean;
  
  /** Required state */
  required?: boolean;
  
  /** Auto focus */
  autoFocus?: boolean;
  
  /** Auto complete */
  autoComplete?: string;
  
  /** Max length */
  maxLength?: number;
  
  /** Min length */
  minLength?: number;
  
  /** Pattern */
  pattern?: string;
  
  /** Input mode */
  inputMode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
  
  /** Error state */
  isInvalid?: boolean;
  
  /** Error message */
  errorMessage?: string;
  
  /** Success state */
  isSuccess?: boolean;
  
  /** Success message */
  successMessage?: string;
  
  /** Helper text */
  helperText?: string;
  
  /** Label */
  label?: string;
  
  /** Label position */
  labelPosition?: 'top' | 'left' | 'right' | 'inside';
  
  /** Left element */
  leftElement?: React.ReactNode;
  
  /** Right element */
  rightElement?: React.ReactNode;
  
  /** Left icon */
  leftIcon?: React.ReactNode;
  
  /** Right icon */
  rightIcon?: React.ReactNode;
  
  /** On change handler */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  
  /** On focus handler */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  
  /** On blur handler */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  
  /** On key down handler */
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  
  /** On key up handler */
  onKeyUp?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  
  /** On key press handler */
  onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  
  /** On paste handler */
  onPaste?: (event: React.ClipboardEvent<HTMLInputElement>) => void;
  
  /** On input handler */
  onInput?: (event: React.FormEvent<HTMLInputElement>) => void;
  
  /** On invalid handler */
  onInvalid?: (event: React.FormEvent<HTMLInputElement>) => void;
  
  /** On reset handler */
  onReset?: (event: React.FormEvent<HTMLInputElement>) => void;
  
  /** On submit handler */
  onSubmit?: (event: React.FormEvent<HTMLInputElement>) => void;
  
  /** On click handler */
  onClick?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On double click handler */
  onDoubleClick?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On context menu handler */
  onContextMenu?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On mouse down handler */
  onMouseDown?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On mouse enter handler */
  onMouseEnter?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On mouse leave handler */
  onMouseLeave?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On mouse move handler */
  onMouseMove?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On mouse out handler */
  onMouseOut?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On mouse over handler */
  onMouseOver?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On mouse up handler */
  onMouseUp?: (event: React.MouseEvent<HTMLInputElement>) => void;
  
  /** On select handler */
  onSelect?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On touch cancel handler */
  onTouchCancel?: (event: React.TouchEvent<HTMLInputElement>) => void;
  
  /** On touch end handler */
  onTouchEnd?: (event: React.TouchEvent<HTMLInputElement>) => void;
  
  /** On touch move handler */
  onTouchMove?: (event: React.TouchEvent<HTMLInputElement>) => void;
  
  /** On touch start handler */
  onTouchStart?: (event: React.TouchEvent<HTMLInputElement>) => void;
  
  /** On scroll handler */
  onScroll?: (event: React.UIEvent<HTMLInputElement>) => void;
  
  /** On wheel handler */
  onWheel?: (event: React.WheelEvent<HTMLInputElement>) => void;
  
  /** On animation start handler */
  onAnimationStart?: (event: React.AnimationEvent<HTMLInputElement>) => void;
  
  /** On animation end handler */
  onAnimationEnd?: (event: React.AnimationEvent<HTMLInputElement>) => void;
  
  /** On animation iteration handler */
  onAnimationIteration?: (event: React.AnimationEvent<HTMLInputElement>) => void;
  
  /** On transition end handler */
  onTransitionEnd?: (event: React.TransitionEvent<HTMLInputElement>) => void;
  
  /** On drag handler */
  onDrag?: (event: React.DragEvent<HTMLInputElement>) => void;
  
  /** On drag end handler */
  onDragEnd?: (event: React.DragEvent<HTMLInputElement>) => void;
  
  /** On drag enter handler */
  onDragEnter?: (event: React.DragEvent<HTMLInputElement>) => void;
  
  /** On drag exit handler */
  onDragExit?: (event: React.DragEvent<HTMLInputElement>) => void;
  
  /** On drag leave handler */
  onDragLeave?: (event: React.DragEvent<HTMLInputElement>) => void;
  
  /** On drag over handler */
  onDragOver?: (event: React.DragEvent<HTMLInputElement>) => void;
  
  /** On drag start handler */
  onDragStart?: (event: React.DragEvent<HTMLInputElement>) => void;
  
  /** On drop handler */
  onDrop?: (event: React.DragEvent<HTMLInputElement>) => void;
  
  /** On duration change handler */
  onDurationChange?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On ended handler */
  onEnded?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On error handler */
  onError?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On loaded data handler */
  onLoadedData?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On loaded metadata handler */
  onLoadedMetadata?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On load start handler */
  onLoadStart?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On pause handler */
  onPause?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On play handler */
  onPlay?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On playing handler */
  onPlaying?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On progress handler */
  onProgress?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On rate change handler */
  onRateChange?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On seeked handler */
  onSeeked?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On seeking handler */
  onSeeking?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On stalled handler */
  onStalled?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On suspend handler */
  onSuspend?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On time update handler */
  onTimeUpdate?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On volume change handler */
  onVolumeChange?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On waiting handler */
  onWaiting?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On abort handler */
  onAbort?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On can play handler */
  onCanPlay?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On can play through handler */
  onCanPlayThrough?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On cue change handler */
  onCueChange?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On encrypted handler */
  onEncrypted?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On load handler */
  onLoad?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On loaded data handler */
  onLoadedDataCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On loaded metadata capture handler */
  onLoadedMetadataCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On load start capture handler */
  onLoadStartCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On pause capture handler */
  onPauseCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On play capture handler */
  onPlayCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On playing capture handler */
  onPlayingCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On progress capture handler */
  onProgressCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On rate change capture handler */
  onRateChangeCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On seeked capture handler */
  onSeekedCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On seeking capture handler */
  onSeekingCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On stalled capture handler */
  onStalledCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On suspend capture handler */
  onSuspendCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On time update capture handler */
  onTimeUpdateCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On volume change capture handler */
  onVolumeChangeCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On waiting capture handler */
  onWaitingCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On abort capture handler */
  onAbortCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On can play capture handler */
  onCanPlayCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On can play through capture handler */
  onCanPlayThroughCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On cue change capture handler */
  onCueChangeCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On encrypted capture handler */
  onEncryptedCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
  
  /** On load capture handler */
  onLoadCapture?: (event: React.SyntheticEvent<HTMLInputElement, Event>) => void;
}
