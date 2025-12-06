// Type declarations for modules without their own type definitions

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.svg' {
  import * as React from 'react';
  export const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement> & { title?: string }>;
  const src: string;
  export default src;
}

// Image formats
declare module '*.png' { const value: string; export default value; }
declare module '*.jpg' { const value: string; export default value; }
declare module '*.jpeg' { const value: string; export default value; }
declare module '*.gif' { const value: string; export default value; }
declare module '*.webp' { const value: string; export default value; }
declare module '*.ico' { const value: string; export default value; }
declare module '*.bmp' { const value: string; export default value; }
