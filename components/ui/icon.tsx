'use client';

import * as LucideIcons from 'lucide-react';
import { ComponentProps, SVGProps } from 'react';

type IconName = keyof typeof LucideIcons;

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = '', ...props }: IconProps) {
  const IconComponent = LucideIcons[name] as React.ComponentType<SVGProps<SVGSVGElement>>;
  
  if (!IconComponent) {
    console.warn(`Icon '${name}' not found`);
    return null;
  }

  return <IconComponent className={className} {...props} />;
}
